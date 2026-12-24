import { useEffect, useState } from "react"
import axios from "axios"
import { SquarePen, Trash2, Save, X, LoaderCircle } from "lucide-react";

export default function App() {
	const [title, setTitle] = useState("")
	const [description, setDescription] = useState("")
	const [items, setItems] = useState([])
	const [editId, setEditId] = useState(-1)
	const [editTitle, setEditTitle] = useState("")
	const [editDescription, setEditDescription] = useState("")
	const [error, setError] = useState("")
	const [success, setSuccess] = useState("")

	// handle loading states
	const [loading, setLoading] = useState(false)
	const [addLoading, setAddLoading] = useState(false)
	const [deleteLoading, setDeleteLoading] = useState(false)
	const [updateLoading,setUpdateLoading]=useState(false)
	const api = import.meta.env.VITE_BASE_URL

	useEffect(() => {
		getItems()
	}, [])

	const getItems = async () => {
		try {
			setLoading(true)
			const response = await axios.get(api + "/project/todos")
			if (response) {
				setItems(response.data)
			}
			setLoading(false)
		} catch (error) {
			console.log("unable to load")
		}
	}

	const handleAdd = async () => {
		try {
			setError("")
			setAddLoading(true)
			const response = await axios.post(api + "/project/todos", { title, description })
			if (response) {
				console.log(response)
				setTitle("")
				setDescription("")
				setSuccess("Item Added Successfully")
				setAddLoading(false)
				setItems(prev => [...prev, response.data])
				setTimeout(() => {
					setSuccess("")
				}, 3000)
			} else {
				setError("Unable to Add Item")
			}
			setAddLoading(false)
		} catch (error) {
			setError("Unable to Add Item")
			setAddLoading(false)
		}
	}

	const handleDelete = async (id) => {
		console.log(id)
		if (window.confirm("Are You Sure To Delete")) {
			setDeleteLoading(true)
			const response = await axios.delete(api + "/project/todos/" + id)
			setDeleteLoading(false)
			if (response) {
				const updatedItem = items.filter((item) => item._id != id)
				setItems(updatedItem)
			} else {
				alert("unable to delete item")
			}
		}
	}

	const handleEdit = (id,item) => {
		setEditId(id)
		setEditTitle(item.title)
		setEditDescription(item.description)
	}

	const handleUpdate=async(item)=>{
		try{
			setUpdateLoading(true)
			const response=await axios.put(api+"/project/todos/"+editId,{
				title:editTitle,
				description:editDescription
			})
			if(response){
				setEditId(-1)
				item.title=editTitle
				item.description=editDescription

			}else{
				console.log("update failed")
			}
			setUpdateLoading(false)
		}catch(error){
			console.log("update failed")
		}
	}

	return (
		<div className="md:px-15">
			{/* header start */}
			<div className="bg-green-500 text-white text-2xl text-center font-bold p-5">
				<h1>Todo Project</h1>
			</div>
			{/* header end */}

			{/* item adding section start */}
			
			<div className="my-3 px-3 md:px-0 ">
				<h1 className="font-bold text-lg">Add Item</h1>
				{success && <span className="text-green-500">Items Added Successfully</span>}
				<div className="flex gap-3 flex-col md:flex-row my-2">
					<input type="text" placeholder="Title" onChange={(event) => { setTitle(event.target.value) }} value={title} className="px-2 py-1 border border-green-500 outline-none rounded-md w-95 md:w-100" />
					<input type="text" placeholder="Description" onChange={(event) => { setDescription(event.target.value) }} value={description} className="px-2 py-1 border border-green-500 outline-none rounded-md w-95 md:w-100" />
					<button className="bg-black px-2 py-1 text-white rounded-md w-95 md:w-50 cursor-pointer" onClick={handleAdd}>{!addLoading ? "Add" : "Adding..."}</button>
				</div>
				{error && <span className="text-red-500">Unable to Add Item</span>}
			</div>
			{/* item adding section end */}

			{/* item display section start */}
			<h1 className="text-lg font-bold px-3 md:px-0">Tasks</h1>
			{items.length!=0 ? 
			<div className="my-3 px-3 md:px-0 ">
				<ul className="md:grid md:grid-cols-2 md:gap-3">
					{items.map(item => (
						<li key={item._id} className="flex justify-between items-center  bg-blue-200 p-3 rounded-md my-2">
							{editId == item._id ?
								<div className="md:w-100 flex gap-2 flex-col">
									<input type="text" onChange={(event) => { setEditTitle(event.target.value) }} value={editTitle} className="px-2 py-1 border border-green-500 outline-none rounded-md w-auto" />
									<input type="text" onChange={(event) => { setEditDescription(event.target.value) }} value={editDescription} className="px-2 py-1 border border-green-500 outline-none rounded-md" />
								</div>:

								<div className="flex flex-col">
									<span className="font-bold">{item.title}</span>
									<span className="w-50 md:w-75">{item.description}</span>
								</div>
							}
							{editId!=item._id?
							<div className="">
								<button className="bg-yellow-500 px-2 py-1 text-white rounded-md cursor-pointer mr-3" onClick={() => handleEdit(item._id,item)}><SquarePen size={16}/></button>
								<button className="bg-red-500 px-2 py-1 text-white rounded-md cursor-pointer" onClick={() => handleDelete(item._id)}>{deleteLoading ?<LoaderCircle size={18} className="animate-spin" />: <Trash2 size={16} />}</button>
							</div>:
							<div className="">
								<button className="bg-yellow-500 px-2 py-1 text-white rounded-md cursor-pointer mr-3" onClick={() => handleUpdate(item)}>{updateLoading ?<LoaderCircle size={18} className="animate-spin" />:<Save size={16}/>}</button>
								<button className="bg-red-500 px-2 py-1 text-white rounded-md cursor-pointer" onClick={() => setEditId(-1)}><X size={16}/></button>
							</div>
							}
						</li>
					))}
				</ul>
			</div>
			:
			<div className="text-center text-red-500 mt-5">No Task found</div>
			}
			{/* item display section end */}

		</div>
	)
}

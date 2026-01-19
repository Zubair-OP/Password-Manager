import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Manager = () => {
    const [editidx, setEditidx] = useState(null)
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState(JSON.parse(localStorage.getItem("passwordArray")) || [])
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSave = () => {
        let updatedArray ;
        if(editidx !== null){
         updatedArray = [...passwordArray]
         updatedArray[editidx] = form
         setEditidx(null)
        } else {
            updatedArray = [...passwordArray, form]
        }
        setPasswordArray(updatedArray)
        localStorage.setItem("passwordArray", JSON.stringify(updatedArray))
        setform({ site: "", username: "", password: "" })
        toast('Password saved!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const copytext = (text) =>{
        navigator.clipboard.writeText(text)
    }

    const handleEdit = (item,index)=>{
        setEditidx(index)
        setform(item)
    }

    const HandleDelete = (index)=>{
        let updatedArray = [...passwordArray]
        updatedArray.splice(index,1)
        setPasswordArray(updatedArray)
        localStorage.setItem("passwordArray", JSON.stringify(updatedArray))
        toast('Password deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    return (
        <>
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>
            <div className="p-2 md:p-0 md:container md:mx-auto min-h-[88.2vh]">
                <h1 className='text-4xl text font-bold text-center'>
                    <span className='text-green-500'> &lt;</span>
                    <span>Pass</span><span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>

                <div className="flex flex-col p-4 text-black gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="site" id="site" />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name="username" id="username" />
                        <div className="relative w-full">
                            <input value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name="password" id="password" />
                            <span className='absolute right-[3px] top-[4px] cursor-pointer'>
                                <lord-icon
                                    src="https://cdn.lordicon.com/vfczflna.json"
                                    trigger="hover"
                                    style={{ "width": "25px", "height": "25px" }}>
                                </lord-icon>
                            </span>
                        </div>
                    </div>
                    <button onClick={handleSave} className='flex justify-center items-center gap-2 bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover" >
                        </lord-icon>
                        Save</button>
                </div>

                <div className="passwords p-2 md:p-5">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div> No passwords to show</div>}
                    {passwordArray.length != 0 && <div className='overflow-x-auto'>
                        <table className="table-fixed w-full rounded-md overflow-hidden mb-10">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2 w-1/4'>Site</th>
                                    <th className='py-2 w-1/4'>Username</th>
                                    <th className='py-2 w-1/4'>Password</th>
                                    <th className='py-2 w-1/4'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center break-all text-sm px-1'>
                                            <div className='flex items-center justify-center gap-1'>
                                                <a href={item.site} target='_blank'>{item.site}</a>
                                                <div className='lordiconcopy size-5 cursor-pointer flex items-center mb-[2px]'>
                                                    <lord-icon
                                                        onClick={() => copytext(item.site)}
                                                        style={{ "width": "20px", "height": "20px", "paddingTop": "2px", "paddingLeft": "2px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center break-all text-sm px-1'>
                                            <div className='flex items-center justify-center gap-1'>
                                                <span>{item.username}</span>
                                                <div className='lordiconcopy size-5 cursor-pointer flex items-center mb-[2px]'>
                                                    <lord-icon
                                                        onClick={() => copytext(item.username)}
                                                        style={{ "width": "20px", "height": "20px", "paddingTop": "2px", "paddingLeft": "2px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center break-all text-sm px-1'>
                                            <div className='flex items-center justify-center gap-1'>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className='lordiconcopy size-5 cursor-pointer flex items-center mb-[2px]'>
                                                    <lord-icon
                                                        onClick={() => copytext(item.password)}
                                                        style={{ "width": "20px", "height": "20px", "paddingTop": "2px", "paddingLeft": "2px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover" >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='justify-center py-2 border border-white text-center w-1/4 px-1'>
                                            <span className='cursor-pointer mx-1 inline-block'>
                                                <lord-icon
                                                    onClick={() => handleEdit(item,index)}
                                                    src="https://cdn.lordicon.com/gwlusjdu.json"
                                                    trigger="hover"
                                                    style={{ "width": "20px", "height": "20px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-1 inline-block'>
                                                <lord-icon
                                                    onClick={()=>HandleDelete(index)}
                                                    src="https://cdn.lordicon.com/skkahier.json"
                                                    trigger="hover"
                                                    style={{ "width": "20px", "height": "20px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>
                    </div>}
                </div>
            </div>
        </>
    )
}

export default Manager

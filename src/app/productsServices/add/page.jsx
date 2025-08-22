"use client"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { addProduct } from "@/app/actions/products/addProduct"

export default function AddProductPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [errors, setErrors] = useState({})

   
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/signin")
        }
    }, [status, router])

    const handleSubmit = async (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const price = e.target.price.value
        const description = e.target.description.value

        const newErrors = {}
        if (!name.trim()) newErrors.name = "Name is required"
        if (!price) newErrors.price = "Price is required"
        if (!description.trim()) newErrors.description = "Description is required"

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        try {
            const result = await addProduct({ name, price, description, userEmail: session.user.email })

            if (result.success) {
                alert("Product added successfully!")
                e.target.reset()
            } else {
                alert(result.message)
            }
        } catch (error) {
            console.error(error)
            alert("Something went wrong")
        }
    }

    if (status === "loading") {
        return <p className="text-center mt-10">Checking authentication...</p>
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
            <div className="card bg-base-100 w-full max-w-md shadow-2xl">
                <div className="card-body">
                    <h1 className="text-2xl font-bold text-center mb-6">Add New Product</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div>
                                <label className="label">Product Name</label>
                                <input type="text" name="name" className="input input-bordered w-full" />
                                {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="label">Price</label>
                                <input type="number" name="price" className="input input-bordered w-full" />
                                {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
                            </div>

                            <div>
                                <label className="label">Description</label>
                                <textarea name="description" className="textarea textarea-bordered w-full"></textarea>
                                {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                            </div>

                            <button type="submit" className="btn btn-primary w-full mt-2">
                                Add Product
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

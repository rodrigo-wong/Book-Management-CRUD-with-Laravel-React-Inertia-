import React, { use } from "react";
import { useForm } from "@inertiajs/react";
import AppLayout from "../../Layouts/AppLayout";

const Create = ({ success }) => {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        author: "",
        price: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("books.store"), {
            preserveState: true,
            onError: (errors) => {
                console.log("Form submission errors:", errors);
            },
            onSuccess: (page) => {
                console.log(
                    "Form submitted successfully with flash data:",
                    page
                );
            },
        });
    };

    return (
        <AppLayout>
            <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Create a New Book</h2>
                {success && (
                    <div className="mb-4 p-2 bg-green-100 text-green-800 rounded">
                        {success}
                    </div>
                )}
                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-gray-700">
                            Title
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData("title", e.target.value)}
                            className="w-full border rounded px-3 py-2"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label htmlFor="author" className="block text-gray-700">
                            Author
                        </label>
                        <input
                            id="author"
                            type="text"
                            value={data.author}
                            onChange={(e) => setData("author", e.target.value)}
                            className="w-full border rounded px-3 py-2"
                        />
                        {errors.author && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.author}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label htmlFor="price" className="block text-gray-700">
                            Price
                        </label>
                        <input
                            id="price"
                            type="number"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            min="0"
                            max="1000"
                            step="0.01"
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.price}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        {processing ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
};

export default Create;

/**
 * Example Component: How to use Sadra API Hooks
 * This file demonstrates various ways to fetch and update content from the backend
 *
 * DELETE THIS FILE after you understand how to use the hooks
 */

"use client";

import { useSadraModule, useCreateOrUpdateModule } from "@/hooks";
import { MODULE_NAMES } from "@/config";
import { useState } from "react";

// Example 1: Define your content type
interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  backgroundImage: string;
}

/**
 * Example 1: Simple GET request to fetch module content
 */
export function SimpleGetExample() {
  const { data, isLoading, isError, error } = useSadraModule<HeroContent>(
    MODULE_NAMES.HERO_SECTION
  );
  console.log("🚀 ~ SimpleGetExample ~ data:", data);

  if (isLoading) {
    return (
      <div className="p-4">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded">
        Error: {error?.message || "Failed to load content"}
      </div>
    );
  }

  if (!data) {
    return <div className="p-4">No content available</div>;
  }

  return (
    <section className="p-8">
      <h1 className="text-4xl font-bold mb-4">{data.title}</h1>
      <h2 className="text-2xl text-gray-600 mb-4">{data.subtitle}</h2>
      <p className="text-lg mb-6">{data.description}</p>
      <button className="px-6 py-3 bg-blue-600 text-white rounded">
        {data.buttonText}
      </button>
    </section>
  );
}

/**
 * Example 2: POST request to create/update module content
 */
export function CreateUpdateExample() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const { mutate, isPending, isSuccess, isError, error } =
    useCreateOrUpdateModule({
      onSuccess: (response) => {
        console.log("Success:", response.message);
        alert("Content saved successfully!");
        // Reset form
        setFormData({ title: "", description: "" });
      },
      onError: (err) => {
        console.error("Error:", err);
        alert("Failed to save content");
      },
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const contentToSave = {
      title: formData.title,
      description: formData.description,
      createdDate: new Date().toISOString(),
    };

    mutate({
      modulaName: MODULE_NAMES.HERO_SECTION, // Note: typo from backend API
      jsonContent: JSON.stringify(contentToSave),
      createdAt: new Date().toISOString(),
      createdBy: "admin", // Replace with actual user
      updatedAt: new Date().toISOString(),
      updatedBy: "admin", // Replace with actual user
    });
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Update Hero Content</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            rows={4}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-3 bg-blue-600 text-white rounded disabled:bg-gray-400"
        >
          {isPending ? "Saving..." : "Save Content"}
        </button>

        {isSuccess && (
          <div className="p-4 bg-green-50 text-green-600 rounded">
            Content saved successfully!
          </div>
        )}

        {isError && (
          <div className="p-4 bg-red-50 text-red-600 rounded">
            Error: {error?.message}
          </div>
        )}
      </form>
    </div>
  );
}

/**
 * Example 3: Fetching list data with proper typing
 */
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface ProductsContent {
  products: Product[];
  sectionTitle: string;
  sectionDescription: string;
}

export function ProductsListExample() {
  const { data, isLoading, isError, refetch } = useSadraModule<ProductsContent>(
    MODULE_NAMES.PRODUCTS
  );

  if (isLoading) {
    return <div className="p-4">Loading products...</div>;
  }

  if (isError || !data) {
    return (
      <div className="p-4">
        <p className="text-red-600 mb-4">Failed to load products</p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">{data.sectionTitle}</h2>
          <p className="text-gray-600">{data.sectionDescription}</p>
        </div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 border rounded hover:bg-gray-50"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-2xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Example 4: Combined GET and POST in one component
 */
export function FullCRUDExample() {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<HeroContent | null>(null);

  // Fetch current content
  const {
    data: currentContent,
    isLoading: isFetching,
    refetch,
  } = useSadraModule<HeroContent>(MODULE_NAMES.HERO_SECTION);

  // Update content mutation
  const { mutate, isPending: isSaving } = useCreateOrUpdateModule({
    onSuccess: () => {
      alert("Content updated successfully!");
      setIsEditing(false);
      refetch(); // Refresh the data
    },
  });

  const handleEdit = () => {
    setEditData(currentContent || null);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editData) return;

    mutate({
      modulaName: MODULE_NAMES.HERO_SECTION,
      jsonContent: JSON.stringify(editData),
      createdAt: new Date().toISOString(),
      createdBy: "admin",
      updatedAt: new Date().toISOString(),
      updatedBy: "admin",
    });
  };

  if (isFetching) {
    return <div className="p-4">Loading...</div>;
  }

  if (!currentContent) {
    return <div className="p-4">No content available</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Hero Section Content</h2>
        {!isEditing && (
          <button
            onClick={handleEdit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Edit
          </button>
        )}
      </div>

      {isEditing && editData ? (
        <div className="space-y-4">
          <input
            type="text"
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            placeholder="Title"
          />
          <input
            type="text"
            value={editData.subtitle}
            onChange={(e) =>
              setEditData({ ...editData, subtitle: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            placeholder="Subtitle"
          />
          <textarea
            value={editData.description}
            onChange={(e) =>
              setEditData({ ...editData, description: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            placeholder="Description"
            rows={4}
          />
          <input
            type="text"
            value={editData.buttonText}
            onChange={(e) =>
              setEditData({ ...editData, buttonText: e.target.value })
            }
            className="w-full px-4 py-2 border rounded"
            placeholder="Button Text"
          />

          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2 bg-green-600 text-white rounded disabled:bg-gray-400"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-6 py-2 bg-gray-300 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 p-6 rounded">
          <h3 className="text-xl font-bold mb-2">{currentContent.title}</h3>
          <h4 className="text-lg text-gray-600 mb-2">
            {currentContent.subtitle}
          </h4>
          <p className="mb-4">{currentContent.description}</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            {currentContent.buttonText}
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Example Page: Using all examples together
 */
export default function SadraApiExamplesPage() {
  const [activeExample, setActiveExample] = useState<string>("simple");

  const examples = [
    { id: "simple", label: "Simple GET", component: SimpleGetExample },
    { id: "create", label: "Create/Update", component: CreateUpdateExample },
    { id: "list", label: "List Data", component: ProductsListExample },
    { id: "crud", label: "Full CRUD", component: FullCRUDExample },
  ];

  const ActiveComponent =
    examples.find((ex) => ex.id === activeExample)?.component ||
    SimpleGetExample;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-4">Sadra API Examples</h1>
          <div className="flex gap-2">
            {examples.map((example) => (
              <button
                key={example.id}
                onClick={() => setActiveExample(example.id)}
                className={`px-4 py-2 rounded ${
                  activeExample === example.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <ActiveComponent />
      </div>
    </div>
  );
}

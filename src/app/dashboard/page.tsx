"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Ban, Trash2, CheckCircle, FileText, PlusCircle, LayoutDashboard, Edit } from "lucide-react";
import toast from "react-hot-toast";

interface UserData {
  _id: string;
  name: string;
  email: string;
  age: number;
  description: string;
  isBanned?: boolean;
  role: string;
}

interface BlogData {
  _id: string;
  title: string;
  description: string;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'blogs' | 'create-blog'>('users');
  const [users, setUsers] = useState<UserData[]>([]);
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Blog Form State
  const [blogId, setBlogId] = useState("");
  const [blogTitle, setBlogTitle] = useState("");
  const [blogDesc, setBlogDesc] = useState("");
  const [savingBlog, setSavingBlog] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([fetchUsers(), fetchBlogs()]);
    setLoading(false);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      if (data.users) {
        setUsers(data.users);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.blogs) {
        setBlogs(data.blogs);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Delete this user?")) return;
    try {
      const response = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete the user");
      toast.success("User deleted");
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Could not delete the user");
    }
  };

  const handleUserStatus = async (user: UserData) => {
    try {
      const response = await fetch(`/api/users/${user._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: user.isBanned ? "unban" : "ban" }),
      });
      if (!response.ok) throw new Error("Could not update the user");
      toast.success(user.isBanned ? "User reactivated" : "User suspended");
      await fetchUsers();
    } catch {
      toast.error("Could not update the user");
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Delete this blog?")) return;
    try {
      const response = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete the blog");
      toast.success("Blog deleted");
      fetchBlogs();
    } catch (err) {
      console.error(err);
      toast.error("Could not delete the blog");
    }
  };

  const handleEditBlog = (blog: BlogData) => {
    setBlogId(blog._id);
    setBlogTitle(blog.title);
    setBlogDesc(blog.description);
    setActiveTab('create-blog');
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBlog(true);
    try {
      const url = blogId ? `/api/blogs/${blogId}` : "/api/blogs";
      const method = blogId ? "PUT" : "POST";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: blogTitle, description: blogDesc })
      });

      if (!res.ok) throw new Error("Failed to save blog");

      toast.success(blogId ? "Blog updated!" : "Blog created!");
      setBlogId("");
      setBlogTitle("");
      setBlogDesc("");
      setActiveTab('blogs');
      fetchBlogs();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSavingBlog(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 min-h-full flex flex-col fixed left-0 top-0 bottom-0 z-40 pt-24">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <LayoutDashboard className="text-primary" />
            <h2 className="text-xl font-bold">Admin Panel</h2>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'users' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Users size={18} /> All Users
            </button>
            
            <button 
              onClick={() => setActiveTab('blogs')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'blogs' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <FileText size={18} /> All Blogs
            </button>

            <button 
              onClick={() => {
                setBlogId("");
                setBlogTitle("");
                setBlogDesc("");
                setActiveTab('create-blog');
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${activeTab === 'create-blog' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <PlusCircle size={18} /> {blogId ? 'Edit Blog' : 'Add Blog'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 p-8 pt-28 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">

          {activeTab === 'users' && (
            <>
              <div>
                <h1 className="text-3xl font-bold mb-2">Users Directory</h1>
                <p className="text-gray-500">Manage all registered users on the platform.</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">User</th>
                      <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-bold">Details</th>
                      <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="p-8 text-center text-gray-500">No users found.</td>
                      </tr>
                    ) : users.map(user => (
                      <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-4">
                          <p className="font-bold">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </td>
                        <td className="p-4 text-sm max-w-[200px]">
                          <p><span className="font-bold">Age:</span> {user.age || 'N/A'}</p>
                          <p className="truncate text-gray-600" title={user.description}>{user.description || 'No description'}</p>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleUserStatus(user)}
                            className="mr-2 rounded-lg bg-gray-100 px-3 py-2 text-sm hover:bg-gray-200"
                          >
                            {user.isBanned ? "Reactivate" : "Suspend"}
                          </button>
                          <button 
                            onClick={() => handleDeleteUser(user._id)}
                            className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                            title="Delete User"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'blogs' && (
            <>
              <div>
                <h1 className="text-3xl font-bold mb-2">Manage Blogs</h1>
                <p className="text-gray-500">View, edit, and delete blogs.</p>
              </div>

              <div className="grid gap-4">
                {blogs.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 bg-white rounded-2xl border border-gray-200">No blogs found.</div>
                ) : blogs.map(blog => (
                  <div key={blog._id} className="bg-white border border-gray-200 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-xl font-bold">{blog.title}</h3>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-2">{blog.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditBlog(blog)}
                        className="p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg"
                        title="Edit Blog"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDeleteBlog(blog._id)}
                        className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                        title="Delete Blog"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'create-blog' && (
            <>
              <div>
                <h1 className="text-3xl font-bold mb-2">{blogId ? "Edit Blog" : "Create New Blog"}</h1>
                <p className="text-gray-500">{blogId ? "Update your blog details." : "Publish a new article to the website."}</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <form onSubmit={handleSaveBlog} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Blog Title</label>
                    <input 
                      type="text" 
                      value={blogTitle}
                      onChange={(e) => setBlogTitle(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary" 
                      placeholder="Enter blog title"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Description / Content</label>
                    <textarea 
                      value={blogDesc}
                      onChange={(e) => setBlogDesc(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary resize-none" 
                      placeholder="Write your blog content here..."
                      rows={6}
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={savingBlog}
                    className="bg-primary hover:bg-accent text-white py-3 px-6 rounded-xl font-bold transition-colors disabled:opacity-50"
                  >
                    {savingBlog ? "Saving..." : (blogId ? "Update Blog" : "Publish Blog")}
                  </button>
                </form>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

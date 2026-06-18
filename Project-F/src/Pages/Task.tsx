import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useForm } from 'react-hook-form';
import axios, { Axios } from "axios";




const Task = () => {
    const [formState, setFormState] = useState(false);
    const [editTask, setEditTask] = useState<taskListFormat>();
    const token = useSelector(
        (state: any) => state.auth.token
    );

    const role = useSelector(
        (state: any) => state.auth.role
    );
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<taskFormat>();

    type taskFormat = {
        title: string,
        desc: string,
    }
    type taskListFormat = {
        _id: number,
        title: string,
        desc: string,
        createdBy: string,
        createdAt: string,
        updatedAt: string,

    }
    const fetchTask = async () => {
        try {
            console.log("token", token);
            const Response = await axios.get("http://127.0.0.1:3000/task",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            console.log(Response.data)
            SetTaskList(Response.data.tasks);
        }
        catch (err: any) {
            console.log(err.message);
        }
    };

    const [taskList, SetTaskList] = useState<taskListFormat[]>([]);
    useEffect(() => {
        console.log(token)
        fetchTask();
    }, [token])

    const onCreation = async (data: taskFormat) => {
        if (data.title == null || data.desc == null) return;

        try {
            const Request = await axios.post("http://127.0.0.1:3000/task", data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            fetchTask();



            console.log(data)
            console.log("task creation req send")
        }
        catch (err) {
            console.log(err);
        }
    }
    const DeleteTask = async (id: number) => {
        if (id == null) return;
        const confirm: boolean = window.confirm("The task will be deleted permanently")
        if (!confirm) return;
        console.log("TOKEN", token);

        try {

            const Request = await axios.delete(`http://127.0.0.1:3000/task/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (Request) {
                fetchTask();
                console.log("Deletion Requestion successfull");
            }
        }
        catch (err: any) {
            console.log("DELETION API ERROR", err.message)
        }
    }
    const onUpdate = async (data: taskFormat) => {
        try{await axios.put(
            `http://127.0.0.1:3000/task/${editTask?._id}`,
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        fetchTask();
        setEditTask(undefined);
    }
    catch(err:any){
        console.log("Error in updating ",err.message);
    }
    };
    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-4xl mx-auto ">

                <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Task Dashboard
                        </h1>
                        <p className="text-sm text-slate-500">
                            Manage your tasks efficiently
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">
                            Admin
                        </span>
                        <div className="flex flex-col gap-3">

                            <button onClick={() => { setFormState(true) }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                                + New Task
                            </button>
                            {formState && (
                                <form
                                    onSubmit={handleSubmit(onCreation)}
                                    className="bg-white p-4 rounded-xl shadow-sm mb-4 flex flex-col gap-3"
                                >
                                    <input
                                        {...register("title", {
                                            required: "Title is required",
                                        })}
                                        placeholder="Task title"
                                        className="border p-2 rounded"
                                    />
                                    {errors.title && <span className="text-red-500 font-bold"> Set the title</span>}

                                    <textarea
                                        {...register("desc", {
                                            required: "Description is required",
                                        })}
                                        placeholder="Task description"
                                        className="border p-2 rounded"
                                    />
                                    {errors.desc && <span className="text-red-500 font-bold"> Set the description</span>}


                                    <button
                                        type="submit"
                                        className="bg-indigo-600 text-white p-2 rounded"
                                    >
                                        Create Task
                                    </button>
                                </form>
                            )}

                        </div>




                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    {taskList.map((task: taskListFormat) => (
                        <div
                            key={task._id}
                            className=" group bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition hover:-translate-y-0.5"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <span className="text-xs text-slate-400">
                                        Task #{task._id}
                                    </span>

                                    <h2 className="text-lg font-semibold text-slate-800 group-hover:text-blue-400 delay-100">
                                        {task.title}
                                    </h2>
                                </div>

                                <div className="flex gap-2">
                                    <button onClick={() => {
                                        setEditTask(task);
                                    }} className="px-3 py-1.5 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600">
                                        Edit
                                    </button>

                                    <button onClick={() => {
                                        DeleteTask(task._id);
                                    }} className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600">
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <p className="text-slate-600">
                                {task.desc}
                            </p>

                            <div className="mt-4 flex justify-between text-sm text-slate-400">
                                <span>{task.createdBy}</span>
                                <span>
                                    {new Date(task.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            {editTask?._id === task._id && (
                                <form
                                    onSubmit={handleSubmit(onUpdate)}
                                    className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col gap-3"
                                >
                                    <h3 className="text-md font-semibold text-slate-700">
                                        Edit Task
                                    </h3>

                                    <input
                                        defaultValue={editTask.title}
                                        {...register("title")}
                                        className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        placeholder="Task Title"
                                    />

                                    <textarea
                                        defaultValue={editTask.desc}
                                        {...register("desc")}
                                        rows={4}
                                        className="w-full border border-slate-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        placeholder="Task Description"
                                    />

                                    <div className="flex gap-2 justify-end">
                                        <button
                                            type="button"
                                            onClick={() => setEditTask(undefined)}
                                            className="px-4 py-2 rounded-lg bg-slate-500 text-white hover:bg-slate-600 transition"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
                                        >
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default Task

/*
    import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function Task() {
  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Learn React Native",
      desc: "Build a task app",
    },
  ]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const createTask = () => {
    if (!title || !desc) return;

    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title,
        desc,
      },
    ]);

    setTitle("");
    setDesc("");
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 20 }}>
        Task Dashboard
      </Text>

      <TextInput
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
          borderRadius: 8,
        }}
      />

      <TextInput
        placeholder="Task Description"
        value={desc}
        onChangeText={setDesc}
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
          borderRadius: 8,
        }}
      />

      <TouchableOpacity
        onPress={createTask}
        style={{
          backgroundColor: "blue",
          padding: 12,
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Create Task
        </Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "bold", fontSize: 18 }}>
              {item.title}
            </Text>

            <Text>{item.desc}</Text>

            <TouchableOpacity
              onPress={() => deleteTask(item.id)}
              style={{
                backgroundColor: "red",
                marginTop: 10,
                padding: 8,
                borderRadius: 5,
              }}
            >
              <Text style={{ color: "white", textAlign: "center" }}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
    */

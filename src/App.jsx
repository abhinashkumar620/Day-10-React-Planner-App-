import { Badge, Button, Card, DatePicker, Empty, Form, Input, Modal, Popconfirm, Select, Tag, } from "antd";
import React, { useEffect, useState } from "react";
import moment from "moment";

import { FaPlus } from "react-icons/fa6";
import { FiDelete } from "react-icons/fi";
import { usePlanner } from "./store/usePlanner";
import { useForm } from "antd/es/form/Form";

const App = () => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [timer, setTimer] = useState(new Date().toLocaleTimeString());
  const { task, addtask, deleteTask, updateStatus,deleteAllTask } = usePlanner();

  const High = task.filter((item) => item.priority === "High");
  const medium = task.filter((item) => item.priority === "Medium");
  const Lowest = task.filter((item) => item.priority === "Lowest");

  // Count tasks by status
const pendingCount = task.filter((item) => item.status.toLowerCase() === "pending").length;
const progressCount = task.filter((item) => item.status.toLowerCase() === "progress").length;
const completedCount = task.filter((item) => item.status.toLowerCase() === "completed").length;


  const createTask = (value) => {
    value.status = "panding";
    value.id = Date.now();
    value.createdat = new Date();
    addtask(value);
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-red-600";
      case "progress":
        return "bg-blue-600";
      case "completed":
        return "bg-green-600";
      default:
        return "bg-gray-600";
    }
  };



  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(new Date().toLocaleTimeString());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div className="bg-gray-900 h-screen overflow-hidden">
        <nav className="bg-gray-700 text-white h-[60px] fixed top-0 left-0 w-full flex justify-between items-center px-4 sm:px-8 z-50">
          <div className="flex justify-center  gap-1 items-center">
          <p className="bg-[linear-gradient(214deg,_#667eea,_#764ba2)] p-2 rounded-full font-bold">ABC</p>
            <h1 className="text-lg font-semibold">Planer</h1>
          </div>
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <DatePicker
              placeholder="Filter"
              className="!bg-white !text-black rounded-md"
            />
            <button
              onClick={() => setOpen(true)}
              className="bg-blue-600 hover:scale-105 transition-transform text-white gap-1 p-2 rounded-lg flex justify-center items-center"
            >
              <FaPlus className="text-white text-[13px]" />
              <p className="hidden sm:block">Add task</p>
            </button>
          <Popconfirm title='Delete All Task' onConfirm={()=>deleteAllTask()} >
               <button className="bg-red-600 hover:scale-105 transition-transform p-2 rounded-lg flex justify-center items-center gap-1">
              <FiDelete />
              <p className="hidden sm:block">Delete all tasks</p>
            </button>

          </Popconfirm>
       
          </div>
        </nav>
        <section className="fixed top-[60px] left-0 h-[calc(100%-120px)] w-full p-5 grid gap-5  lg:grid-cols-3 overflow-x-auto overflow-y-visible">
          <div className="lg:h-full lg:min-h-0 h-[370px]">
            <Badge.Ribbon
              text="High"
              className="!bg-orange-500 font-bold text-lg !z-[2000]"
            />
            <div className="bg-black p-3 border-2 border-pink-400   rounded-lg h-full min-h-0 overflow-auto">
              <div className="flex mt-5  text-white  flex-col gap-3">
                {High.length === 0 && (
                  <Empty
                    description={
                      <div className="text-white font-bold sm:text-xl md:text-lg ">
                        <p> There is no task as high priority</p>
                        <div className="flex justify-center items-center mt-6 mx-auto">
                          <button
                            onClick={() => setOpen(true)}
                            className="bg-blue-600 hover:scale-105 transition-transform text-white gap-1 p-2 rounded-lg flex justify-center items-center"
                          >
                            <FaPlus className="text-white text-[13px]" />
                            Add task
                          </button>
                        </div>
                      </div>
                    }
                  />
                )}
                {High.map((item, index) => (
                  <Card
                    key={index}
                    className="!bg-slate-800 border !border-gray-600 !text-white hover:!border-green-400 p-3 sm:p-4 min-h-[160px] sm:min-h-[140px]"
                  >
                    <Card.Meta
                      title={<span className="text-white text-lg sm:text-xl">{item.title}</span>}
                      description={
                        <span className="text-white text-sm sm:text-base">
                          {item.description}
                        </span>
                      }
                    />
                    {/* Buttons and Select */}
                    <div className="mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                      {/* Status + Delete */}
                      <div className="flex gap-1 flex-wrap ">
                        <Tag className={`capitalize text-white px-2  rounded ${getStatusColor(item.status)}`}>
                          {item.status}
                        </Tag>

                        <Tag
                          className="bg-pink-600 text-white cursor-pointer flex justify-center items-center"
                          onClick={() => deleteTask(item.id)}
                        >
                          Delete
                        </Tag>
                      </div>

                      {/* Status Select */}
                      <Select
                        value={item.status} // Controlled component
                        onChange={(status) => updateStatus(item.id, status)}
                        size="small"
                        placeholder="Change Status"
                        className="w-full sm:w-[160px]"
                      >
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="Progress">Progress</Select.Option>
                        <Select.Option value="Completed">Completed</Select.Option>
                      </Select>

                    </div>

                    {/* Created At Date */}
                    <div className="mt-3 text-right sm:text-left">
                      <label className="text-sm text-gray-400">
                        {moment(item.createdat).format("DD MMM YYYY hh:mm A")}
                      </label>
                    </div>
                  </Card>

                ))}
              </div>
            </div>
          </div>
          <div className="lg:h-full lg:min-h-0 h-[370px]">
            <Badge.Ribbon
              text="Medium"
              className="!bg-pink-500 font-bold text-lg !z-[2000]"
            />
            <div className="bg-black p-3 border-2 border-pink-400   rounded-lg h-full min-h-0 overflow-auto">
              <div className="flex mt-5  text-white  flex-col gap-3">
                {medium.length === 0 && (
                  <Empty
                    description={
                      <div className="text-white font-bold sm:text-xl md:text-lg ">
                        <p> There is no task as medium priority</p>
                        <div className="flex justify-center items-center mt-6 mx-auto">
                          <button
                            onClick={() => setOpen(true)}
                            className="bg-blue-600 hover:scale-105 transition-transform text-white gap-1 p-2 rounded-lg flex justify-center items-center"
                          >
                            <FaPlus className="text-white text-[13px]" />
                            Add task
                          </button>
                        </div>
                      </div>
                    }
                  />
                )}
                {medium.map((item, index) => (
                  <Card
                    key={index}
                    className="!bg-slate-800 border !border-gray-600 !text-white hover:!border-green-400 p-3 sm:p-4 min-h-[160px] sm:min-h-[140px]"
                  >
                    <Card.Meta
                      title={<span className="text-white text-lg sm:text-xl">{item.title}</span>}
                      description={
                        <span className="text-white text-sm sm:text-base">
                          {item.description}
                        </span>
                      }
                    />

                    {/* Buttons and Select */}
                    <div className="mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                      {/* Status + Delete */}
                      <div className="flex gap-1 flex-wrap ">
                        <Tag className={`capitalize text-white px-2  rounded ${getStatusColor(item.status)}`}>
                          {item.status}
                        </Tag>

                        <Tag
                          className="bg-pink-600 text-white cursor-pointer flex justify-center items-center"
                          onClick={() => deleteTask(item.id)}
                        >
                          Delete
                        </Tag>
                      </div>

                      {/* Status Select */}
                      <Select
                        value={item.status} // Controlled component
                        onChange={(status) => updateStatus(item.id, status)}
                        size="small"
                        placeholder="Change Status"
                        className="w-full sm:w-[160px]"
                      >
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="Progress">Progress</Select.Option>
                        <Select.Option value="Completed">Completed</Select.Option>
                      </Select>
                    </div>

                    {/* Created At Date */}
                    <div className="mt-3 text-right sm:text-left">
                      <label className="text-sm text-gray-400">
                        {moment(item.createdat).format("DD MMM YYYY hh:mm A")}
                      </label>
                    </div>
                  </Card>

                ))}
              </div>
            </div>
          </div>

          <div className="lg:h-full lg:min-h-0 h-[370px]">
            <Badge.Ribbon
              text="Lowest"
              className="!bg-blue-500 font-bold text-lg !z-[2000]"
            />

            <div className="bg-black p-3 border-2 border-pink-400   rounded-lg h-full min-h-0 overflow-auto">
              <div className="flex mt-5  text-white  flex-col gap-3">
                {Lowest.length === 0 && (
                  <Empty
                    description={
                      <div className="text-white font-bold sm:text-xl md:text-lg ">
                        <p> There is no task as Lowest priority</p>
                        <div className="flex justify-center items-center mt-6 mx-auto">
                          <button
                            onClick={() => setOpen(true)}
                            className="bg-blue-600 hover:scale-105 transition-transform text-white gap-1 p-2 rounded-lg flex justify-center items-center"
                          >
                            <FaPlus className="text-white text-[13px]" />
                            Add task
                          </button>
                        </div>
                      </div>
                    }
                  />
                )}

                {Lowest.map((item, index) => (
                  <Card
                    key={index}
                    className="!bg-slate-800 border !border-gray-600 !text-white hover:!border-green-400 p-3 sm:p-4 min-h-[160px] sm:min-h-[140px]"
                  >
                    <Card.Meta
                      title={<span className="text-white text-lg sm:text-xl">{item.title}</span>}
                      description={
                        <span className="text-white text-sm sm:text-base">
                          {item.description}
                        </span>
                      }
                    />

                    {/* Buttons and Select */}
                    <div className="mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                      {/* Status + Delete */}
                      <div className="flex gap-1 flex-wrap ">
                        <Tag className={`capitalize text-white px-2  rounded ${getStatusColor(item.status)}`}>
                          {item.status}
                        </Tag>

                        <Tag
                          className="bg-pink-600 text-white cursor-pointer flex justify-center items-center"
                          onClick={() => deleteTask(item.id)}
                        >
                          Delete
                        </Tag>
                      </div>

                      {/* Status Select */}
                      <Select
                        value={item.status} // Controlled component
                        onChange={(status) => updateStatus(item.id, status)}
                        size="small"
                        placeholder="Change Status"
                        className="w-full sm:w-[160px]"
                      >
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="Progress">Progress</Select.Option>
                        <Select.Option value="Completed">Completed</Select.Option>
                      </Select>
                    </div>

                    {/* Created At Date */}
                    <div className="mt-3 text-right sm:text-left">
                      <label className="text-sm text-gray-400">
                        {moment(item.createdat).format("DD MMM YYYY hh:mm A")}
                      </label>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

    <footer className="bg-black border-t-4 border-gray-300  text-white h-auto py-5 px-2 fixed bottom-0 left-0 w-full z-50">
   <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 w-full max-w-6xl mx-auto">
    <div className="text-sm sm:text-base font-bold">
      {timer}
    </div>
    {/* Task Count Section */}
    <div className="flex  sm:flex-row sm:items-center gap-2 text-sm sm:text-base">
      <h2 className="font-semibold">Total: {task.length}</h2>
      <span className="text-red-400 font-medium">Pending: {pendingCount}</span>
      <span className="text-blue-400 font-medium">Progress: {progressCount}</span>
      <span className="text-green-400 font-medium">Completed: {completedCount}</span>
    </div>

    
    
  </div>
</footer>


        <Modal
          open={open}
          footer={null}
          onCancel={handleClose}
          maskClosable={false}
        >
          <h2 className="text-lg font-medium mb-4">Add new Task</h2>

          <Form onFinish={createTask} form={form}>
            <Form.Item
              name="title"
              rules={[{ required: true, message: "Please enter task name" }]}
            >
              <Input
                placeholder="Add Task Name"
                size="large"
                className="border hover:!border-amber-600"
              />
            </Form.Item>

            <Form.Item
              name="description"
              rules={[
                { required: true, message: "Please enter task description" },
              ]}
            >
              <Input.TextArea
                placeholder="Task description goes here"
                rows={4}
                className="border hover:!border-amber-600"
              />
            </Form.Item>

            <Form.Item
              name="priority"
              className="!border hover:!border-amber-600 !rounded-lg"
              rules={[{ required: true, message: "Please enter priority" }]}
            >
              <Select placeholder=" Select priority">
                <Select.Option value="High">High</Select.Option>
                <Select.Option value="Medium">Medium</Select.Option>
                <Select.Option value="Lowest">Lowest</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="date"
              rules={[{ required: true, message: "Please select a date" }]}
            >
              <DatePicker
                placeholder="Filter"
                className="border hover:!border-amber-600 w-full"
              />
            </Form.Item>

            <Form.Item className="flex justify-center !mt-5">
              <Button
                htmlType="submit"
                type="default"
                size="large"
                className="!bg-green-400 !text-white hover:!bg-green-500 hover:!scale-105 transition-transform "
              >
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </>
  );
};
export default App;

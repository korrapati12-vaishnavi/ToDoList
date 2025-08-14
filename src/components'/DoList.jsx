import React, { useState, useEffect } from 'react';

export default function DoList() {
  let [taskList, setTaskList] = useState(() => {
    let save = localStorage.getItem("taskList");
    return save ? JSON.parse(save) : [];
  });

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList));
  }, [taskList]);

  function addTask(task) {
    setTaskList(prevList => [...prevList, task]);
  }

  function deleteTask(id) {
    setTaskList(prevList => prevList.filter(task => task.id !== id));
  }

  return (
    <>
      <Form addTask={addTask} />
      <TaskList taskList={taskList} deleteTask={deleteTask} />
    </>
  );
}

function Form({ addTask }) {
  let [itemName, setItemName] = useState("");
  let [qty, setQty] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!itemName || !qty) return;

    addTask({
      itemName,qty,isDone: false
    });

    setItemName("");
    setQty("");
  }

  return (
    <section className='container-fluid mt-4'>
      <div className="row">
        <div className="col-md-6 m-auto">
          <div className="card">
            <div className="card-header bg-info text-center text-white">
              <h2>Carry Required Items To Attend Class</h2>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className='mb-2'>
                  <input
                    type="text" placeholder='Item Name' className='form-control' value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                  />
                </div>
                <div className='mb-2'>
                  <input type="number" placeholder='Qty'className='form-control' value={qty}
                    onChange={e => setQty(e.target.value)}
                  />
                </div>
                <div className='mb-2'>
                  <input
                    type="submit"
                    className='btn btn-info btn-md'
                    value="Add"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TaskList({ taskList, deleteTask }) {
  return (
    <section className='container-fluid mt-3'>
      <div className="row">
        <div className="col-6 m-auto">
          <div className="card">
            <div className="card-body">
              <ol className='list-group'>
                {
                  taskList.length > 0 ? (
                    taskList.map(item =>
                      <Task id={item.id} item={item} deleteTask={deleteTask} />
                    )
                  ) : (
                    <p className="text-center">No items yet.</p>
                  )
                }
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Task({ item, deleteTask }) {
  let { id, itemName, qty } = item;

  return (
    <li className='list-group-item mb-2 d-flex align-items-center justify-content-between'>
      <span className='fw-bold'>{itemName} ➡️ {qty}</span>
      <button className=' btn-sm' onClick={() => deleteTask(id)}>❌</button>
    </li>
  );
}

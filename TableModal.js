import React from 'react'
import { useSelector, useDispatch } from "react-redux"
import { setTodoDelete, setTodoEdit, } from './SliceModal';

function TableModal({ setIsOpen }) {

    const todo = useSelector((state) => state.todoSlice.todo)
    const dispatch = useDispatch();
    return (
        <table className="data-table" >
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Age</th>
                    <th>Date</th>
                    <th>Nationality</th>
                    <th>Martial Status</th>
                    <th>Gender</th>
                    <th>Address</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>

                {todo.length === 0 ? (<tr><td colSpan='10' style={{ textAlign: 'center' }}>No Records Found</td></tr>) : (
                    todo.map((item, index) => (

                        <tr>

                            <td>{item.firstName}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                            <td>{item.age}</td>
                            <td>{item.date}</td>
                            <td>{item.drop}</td>
                            <td>{item.check ? "MARRIED" : "UNMARRIED"}</td>
                            <td>{item.radio}</td>
                            <td>{item.address}</td>
                            <td>
                                <button onClick={() => { dispatch(setTodoEdit({ item, index })); setIsOpen(true) }}>Edit</button>
                                <button onClick={() => dispatch(setTodoDelete(index))}>Delete</button>
                            </td>
                        </tr>
                    ))
                )}

            </tbody>
        </table >

    )
}

export default TableModal
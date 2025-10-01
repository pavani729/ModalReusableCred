import React from 'react'
import { useSelector } from 'react-redux';






import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

function Example({ isopen, toggle, title, btnSave, btnCancel, btnbody, handleSubmit, setTodoCancel }) {
    const edit = useSelector((state) => state.modal.editindex)



    return (
        <div>

            <Modal isOpen={isopen} toggle={toggle} >
                <ModalHeader toggle={toggle}>{title}</ModalHeader>
                <ModalBody>
                    {btnbody()}
                </ModalBody>
                <ModalFooter>
                    <Button color="danger" onClick={(e) => handleSubmit(e)}>
                        {/* {btnSave ? btnSave : "SUBMIT"} */}
                        {edit !== null ? "UPDATE" : btnSave}
                    </Button>{' '}
                    <Button color="secondary" onClick={() => {
                        setTodoCancel();
                        toggle();
                    }}>

                        {btnCancel ? btnCancel : "CANCEL"}
                    </Button>
                </ModalFooter>
            </Modal>
        </div >
    );
}

export default Example;

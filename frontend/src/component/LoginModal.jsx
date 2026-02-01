import React from 'react'
import Login from './login'

const LoginModal = () => {
    return (
        <>
             <div
                    className="modal fade "
                    id="exampleModal"
                    tabIndex={-1}
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                    
                >
                    <div className="modal-dialog bg-primary">
                        <div className="modal-content bg-warning">
                            <div className="modal-header">
                                
                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                />
                            </div>
                            <div className="modal-body">
                                <Login/>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                >
                                    Close
                                </button>
                                <button type="button" className="btn btn-primary">
                                    Save changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

        </>
    )
}

export default LoginModal

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/userRelated/userHandle';
import Popup from '../../../components/Popup';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import axios from 'axios';
import { CircularProgress } from '@mui/material';

const AddStudent = ({ situation }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const params = useParams()

    const userState = useSelector(state => state.user);
    const { status, currentUser, response, error } = userState;
    const { sclassesList, loading } = useSelector((state) => state.sclass);

    const [name, setName] = useState('');
    const [rollNum, setRollNum] = useState('');
    const [password, setPassword] = useState('')
    const [email, setEmail] = useState('')
    const [retypepassword, setRetypepassword] = useState('')
    const [className, setClassName] = useState('')
    const [sclassName, setSclassName] = useState('')

    const adminID = currentUser._id
    const role = "Student"
    const attendance = []

    useEffect(() => {
        if (situation === "Class") {
            setSclassName(params.id);
        }
    }, [params.id, situation]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false)

    useEffect(() => {
        // only fetch classes when adminID is available
        if (adminID) dispatch(getAllSclasses(adminID, "Sclass"));
    }, [adminID, dispatch]);

    const createSampleClasses = async () => {
        if (!adminID) return;
        try {
            await axios.post(`${process.env.REACT_APP_BASE_URL}/SclassSeed/${adminID}`);
            dispatch(getAllSclasses(adminID, "Sclass"));
        } catch (err) {
            console.error('Failed to seed classes', err);
        }
    }

    const changeHandler = (event) => {
        const val = event.target.value;
        // handle placeholder / loading / no-data values
        if (val === 'Select Class' || val === '') {
            setClassName('Select Class');
            setSclassName('');
            return;
        }

        const selectedClass = sclassesList && sclassesList.find(
            (classItem) => classItem.sclassName === val
        );

        if (!selectedClass) {
            // defensive fallback
            setClassName('Select Class');
            setSclassName('');
            return;
        }

        setClassName(selectedClass.sclassName);
        setSclassName(selectedClass._id);
    }

    const fields = { name, rollNum, password, retypepassword, email, sclassName, adminID, role, attendance }

    const submitHandler = (event) => {
        event.preventDefault()
        if (sclassName === "") {
            setMessage("Please select a classname")
            setShowPopup(true)
        }
        else {
            setLoader(true)
            dispatch(registerUser(fields, role))
        }
    }

    useEffect(() => {
        if (status === 'added') {
            dispatch(underControl())
            navigate(-1)
        }
        else if (status === 'failed') {
            setMessage(response)
            setShowPopup(true)
            setLoader(false)
        }
        else if (status === 'error') {
            setMessage("Network Error")
            setShowPopup(true)
            setLoader(false)
        }
    }, [status, navigate, error, response, dispatch]);

    return (
        <>
            <div className="register">
                <form className="registerForm" onSubmit={submitHandler}>
                    <span className="registerTitle">Add Student</span>
                    <label>Name</label>
                    <input className="registerInput" type="text" placeholder="Enter student's name..."
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name" required />

                    {
                        situation === "Student" &&
                        <>
                            <label>Class</label>
                                <select
                                    className="registerInput"
                                    value={className}
                                    onChange={changeHandler}
                                    disabled={loading || !sclassesList || sclassesList.length === 0}
                                    required>
                                    <option value='Select Class'>Select Class</option>
                                    {loading ? (
                                        <option value="">Loading classes...</option>
                                    ) : sclassesList && sclassesList.length > 0 ? (
                                        sclassesList.map((classItem, index) => (
                                            <option key={index} value={classItem.sclassName}>
                                                {classItem.sclassName}
                                            </option>
                                        ))
                                    ) : (
                                        <>
                                            <option value="">No classes available</option>
                                            <option value="" disabled> </option>
                                        </>
                                    )}
                                </select>
                                {/* show seed button in dev when there are no classes */}
                                {(!loading && (!sclassesList || sclassesList.length === 0)) && (
                                    <div style={{ marginTop: 8 }}>
                                        <button type="button" onClick={createSampleClasses}>Create sample classes</button>
                                    </div>
                                )}
                        </>
                    }

                    <label>Roll Number</label>
                    <input className="registerInput" type="number" placeholder="Enter student's Roll Number..."
                        value={rollNum}
                        onChange={(event) => setRollNum(event.target.value)}
                        required />

                    <label>Email</label>
                    <input className="registerInput" type="email" placeholder="Enter student's email..."
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required />

                    <label>Password</label>
                    <input className="registerInput" type="password" placeholder="Enter student's password..."
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete="new-password" required />

                    <label>Retype Password</label>
                    <input className="registerInput" type="password" placeholder="Retype student's password..."
                        value={retypepassword}
                        onChange={(event) => setRetypepassword(event.target.value)}
                        autoComplete="new-password" required />

                    <small>Password must be at least 8 characters, include a number and an uppercase letter.</small>

                    <button className="registerButton" type="submit" disabled={loader}>
                        {loader ? (
                            <CircularProgress size={24} color="inherit" />
                        ) : (
                            'Add'
                        )}
                    </button>
                </form>
            </div>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    )
}

export default AddStudent
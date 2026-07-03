import React, { useEffect, useState , useId} from "react";
function UseEffectComp() {
    const userNameId = useId()
    const passwordId = useId()
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [data, setData] = useState([])

    useEffect(() => {
        if(data.length > 0){
            console.log("Form submitted with data:", data)
        }
    }, [data]) // [] dependency


    const userNameChange = (e) => {
        setUserName(e.target.value)

    }
    const passwordHandler = (e) => {
        setPassword(e.target.value)

    }
    const submitHandler = (e) => {
        e.preventDefault()
        const newData = {
            id: useId(),
            userName: userName,
            password: password,
            userNameId: userNameId,
            passwordId: passwordId
        }
        setData([...data, newData])
        setUserName("")
        setPassword("")

    }
    return (
        <div className="ml-3">


            <h2>useEffect example</h2>
            <input id={userNameId} className="border border-gray-400" type="email" value={userName} onChange={userNameChange} placeholder="enter your username" /> <br />
            <br />
            <input id={passwordId} className="border border-gray-400" type="password" value={password} onChange={passwordHandler} placeholder="enter your password" />
            <br />  <br />
            <button className="border border-gray-600 p-2 " onClick={submitHandler}>form submit</button>
            
            <div className="mt-4">
                <h3>Submitted Data:</h3>
                {data.length > 0 ? (
                    <ul className="border border-gray-300 p-2">
                        {data.map((item, index) => (
                            <li key={index} className="border-b border-gray-200 p-2">
                                <p><strong>Username:</strong> {item.userName}</p>
                                <p><strong>Password:</strong> {item.password}</p>
                                <p><strong>Username ID:</strong> {item.userNameId}</p>
                                <p><strong>Password ID:</strong> {item.passwordId}</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No data submitted yet</p>
                )}
            </div>
        </div>

    )
}

export default UseEffectComp;
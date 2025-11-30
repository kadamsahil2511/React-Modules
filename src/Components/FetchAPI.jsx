import {useEffect, useState} from 'react';

export default function Users(){
    const [users, setUsers] = useState([]);
    
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsers(data))
            .catch(error => console.error('Error fetching users:', error));
    }, []); 

    return (
        <div>
            <h3 className="text-2xl font-bold mb-4">Fetched Users:</h3>
            <ul className="list-disc pl-5">
                {users.slice(0, 5).map(user => (
                    <li key={user.id} className="mb-2">
                        {user.id} - {user.name} ({user.email})
                    </li>))}
            </ul>
        </div>
    );
}
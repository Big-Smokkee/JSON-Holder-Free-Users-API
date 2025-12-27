const loadUsers = () => {
    const url = "https://jsonplaceholder.typicode.com/users";
    fetch(url).then(res => res.json()).then(json => displayUsers(json));
}

const displayUsers = (users) => {
    const usersList = document.getElementById("users-list");
    usersList.innerHTML = "";
    for (let user of users) {
        const li = document.createElement("li");
        li.innerHTML = `<div class = "mb-2">
                            <h2 class="text-xl font-bold">Name : ${user.name}</h2>
                            <p>Email : ${user.email}</p>
                            <p>City : ${user.address.city}</p>
                            <h4 class="text-[18px] font-medium">Phone : ${user.phone}</h4>
                            <h4 class="text-[18px] font-medium">Website : ${user.website}</h4>
                        </div>`;
        usersList.appendChild(li);
    }
}
loadUsers();
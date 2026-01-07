//API calling logic with Async await
const getDetails = async () => {
    //request data gathering logic
    let userId = document.getElementById("user_id").value;
    let para = document.getElementById("simple");
    let result = document.getElementById("sample");
     if (userId == "") {
       alert("Please Enter User Id");
     }
    //validation logic
    para.style.display = "block";
   
    //business logic
    try {
       const[userRes,postRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
          fetch(`https://jsonplaceholder.typicode.com/posts?userID=${userId}`)
       ]);
        const userData = await userRes.json();
        const postData = await postRes.json();
         result.innerHTML = `
    <h3>${userData.name}</h3>
    <p>${userData.email}</p>
    <h3>Posts</h3>
    <ul>
    ${postData.map((item) => `<li>${item.title}</li>`)}
    </ul>`;
    }
    catch (error) {
        result.innerHTML = "<h3> Something went wrong</h3>";
    }
}


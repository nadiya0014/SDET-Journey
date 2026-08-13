console.log("DAY 4 - FETCH API");
async function getUsers() {
  try {
    console.log("Fetching users from API");
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    // console.log(users);
    //     console.log(users[0].name);
    // console.log(users[0].email);
    // console.log(users[0].address.city);
    //console.log(JSON.stringify(users, null, 2)); raw json {null,2 } make it pretty printed
    console.log("Got", users.length, "users");
    const names = users.map((user) => user.name);
    console.log("User names:", names.slice(0, 3));
    const cityFilter = users.filter(
      (user) => user.address.city === "Gwenborough",
    );
    console.log(
      "Users in Gwenborough:",
      cityFilter.map((u) => u.name),
    );
  } catch (error) {
    console.log("Error:", error.message);
  }
}
getUsers();
// ---------- POST REQUEST (Send data) ----------
async function createPost() {
  try {
    console.log("🔄 Creating a new post...");

    const newPost = {
      title: "My First API Test",
      body: "This is a test post from my SDET journey!",
      userId: 1,
    };

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPost),
    });

    const created = await response.json();
    console.log("Post created with ID:", created.id);
    console.log("Response:", created);
  } catch (error) {
    console.log(" Error:", error.message);
  }
}

createPost();

let isRunning = false;
let intervalId = null;
let currentIndex = 0;

const relations = [
  { name: "Love ❤️", image: "https://thumbs.dreamstime.com/b/png-poster-couple-heart-against-transparent-background-381623663.jpg" },
  { name: "Friends 🤝", image: "https://png.pngtree.com/png-clipart/20230801/ourmid/pngtree-two-cute-girl-best-friends-sticker-png-image_9118480.png" },
  { name: "Sisters 👭", image: "https://i.pinimg.com/736x/fe/0f/7a/fe0f7a2f4f9298aed85765eee410c8d2.jpg" },
  { name: "Enemies 😡", image: "https://lessonpix.com/drawings/688053/380x380/Enemies.png" },
  { name: "Besties 💞", image: "https://png.pngtree.com/png-vector/20250730/ourmid/pngtree-two-best-friends-hugging-with-besties-forever-heart-and-joyful-smile-png-image_16920005.webp" },
  { name: "Crush 💘", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7t47ATkssUkYkE6WZ4fo4HxeErT23RPbQlWM5c_nl_2iO6peDVxKGHx_tMRGKz5j0f30&usqp=CAU" },
  { name: "Nothing 😢", image: "https://thumbnail.imgbin.com/7/25/9/sad-couple-illustration-of-a-couple-with-a-broken-heart-AfacfedJ_t.jpg" }
];

function toggleRelation() {
  const btn = document.getElementById("startStopBtn");
  const yourName = document.getElementById("yourName").value.trim();
  const crushName = document.getElementById("crushName").value.trim();
  const result = document.getElementById("result");

  if (!yourName || !crushName) {
    result.textContent = "Please enter both names!";
    return;
  }

  if (!isRunning) {
    
    btn.textContent = "Stop";
    result.textContent = "";
    intervalId = setInterval(showNextRelation, 1000);
    isRunning = true;
  } else {
    
    clearInterval(intervalId);
    btn.textContent = "Start";
    isRunning = false;

    const selected = relations[currentIndex];
    result.textContent = `${yourName} & ${crushName}: ${selected.name}`;
  }
}

function showNextRelation() {
  const relationImage = document.getElementById("relationImage");
  const relationText = document.getElementById("relationText");

  currentIndex = Math.floor(Math.random() * relations.length);
  const selected = relations[currentIndex];

  relationImage.src = selected.image;
  relationText.textContent = selected.name;
}


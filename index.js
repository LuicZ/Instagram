const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]





const hearts = document.querySelectorAll(".heart");
const postImages = document.querySelectorAll(".post");
const likeTexts = document.querySelectorAll(".likes");

hearts.forEach(function(heart, index) {
    heart.addEventListener("click", function() {

        heart.classList.toggle("liked");

        if (heart.classList.contains("liked")) {
            heart.src = "images/filled_Heart.png";
            posts[index].likes++;
        } else {
            heart.src = "images/icon-heart.png";
            posts[index].likes--;
        }

        likeTexts[index].textContent = posts[index].likes + " likes";
    });
});


postImages.forEach(function(postImage, index) {
    postImage.addEventListener("dblclick", function() {

        if (!hearts[index].classList.contains("liked")) {

            hearts[index].classList.add("liked");
            hearts[index].src = "images/filled_Heart.png";

            posts[index].likes++;

            likeTexts[index].textContent = posts[index].likes + " likes";
        }
    });
});

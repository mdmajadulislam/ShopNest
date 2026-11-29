const videoData = [
        "../assets/video/video1.mp4",
        "../assets/video/song.mp4"
];

function videoContiner(video){
        return(
             `<div class="video-box">
                <video src=${video} controls></video>
                
                <div class="video-info">
                        <button>Like</button>
                        <button>Share</button>
                </div>
              </div>`
        );
}
const videoBox = document.querySelector(".video-continer")

videoData.reverse().forEach(video => {
    videoBox.innerHTML += videoContiner(video);
});


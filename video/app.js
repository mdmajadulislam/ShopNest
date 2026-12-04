export const videoData = [
        "../assets/video/video.mp4",
        "../assets/video/video1.mp4",
        "../assets/video/video2.mp4",
        "../assets/video/video3.mp4",
        "../assets/video/video4.mp4",
        "../assets/video/video5.mp4",
        "../assets/video/video6.mp4",
        "../assets/video/video7.mp4",
        "../assets/video/video8.mp4",
        "../assets/video/video9.mp4",
        "../assets/video/video10.mp4",
        "../assets/video/video11.mp4",
        "../assets/video/video12.mp4",
        "../assets/video/video13.mp4",
        "../assets/video/video14.mp4",
        "../assets/video/video15.mp4",
        "../assets/video/video16.mp4",
        "../assets/video/video17.mp4",
        "../assets/video/video18.mp4",
        "../assets/video/video19.mp4",
        "../assets/video/video20.mp4",
        "../assets/video/video21.mp4",
        "../assets/video/video22.mp4",
        "../assets/video/video23.mp4",
        "../assets/video/video24.mp4",
        "../assets/video/video25.mp4",
        "../assets/video/video26.mp4",
        "../assets/video/video27.mp4",
        "../assets/video/video28.mp4",
        "../assets/video/video29.mp4",
        "../assets/video/video30.mp4",
        "../assets/video/video31.mp4",
        "../assets/video/video32.mp4",
        "../assets/video/video33.mp4",
        "../assets/video/video34.mp4",
        "../assets/video/video35.mp4",
        "../assets/video/video36.mp4",
        "../assets/video/video37.mp4",
        "../assets/video/video38.mp4",
        "../assets/video/video39.mp4",
        "../assets/video/video40.mp4",
        "../assets/video/video41.mp4",
        "../assets/video/video42.mp4",
        "../assets/video/video43.mp4",
        "../assets/video/video44.mp4",
        "../assets/video/video45.mp4",
        "../assets/video/video46.mp4",
        "../assets/video/video47.mp4",
        "../assets/video/video48.mp4"
];

///*ad => 	Epic link && Pleasant link*/
function videoContiner(video){
        return(
             `<div class="video-box">
                <video data-src="${video}" class="video" controls preload="none" playsinline muted></video>
                
                <div class="video-info">
                        <button type="button" class="btn"><a href="https://uplcm.com/4/12275619" target="__black"><i class="fa-regular fa-thumbs-up"></a></i></button>
                        <button type="button" class"btn"><a href="https://uplcm.com/4/12275647" target="__black"><i class="fa-solid fa-square-share-nodes"></a></i></button>
                </div>
              </div>`
        );
};


//video continer and reversed video 
const videoBox = document.querySelector(".video-continer");
const reversedVideos = [...videoData].reverse();
//loading 1setp 10 video 
let currentIndex = 0;
const videosPerPage = 10;


//scroll and play video 
const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
                const video = entry.target;
                if(entry.isIntersecting && entry.intersectionRatio >= 0.6){
                        if(!video.src){
                                video.src = video.dataset.src;
                        };
                        document.querySelectorAll(".video").forEach(otherVideo => {
                                if(otherVideo !== video){
                                        otherVideo.pause();
                                }
                        });
                        video.play().catch(() => {});
                }else{
                        video.pause();
                }
        });
},{
        threshold: 0.6
});


//loading 10 video 
function loadMoreVideo(){
        if(!videoBox || currentIndex >= reversedVideos.length) return;

        const nextVideos = reversedVideos.slice(currentIndex, currentIndex + videosPerPage);
        const htmlChunk  = nextVideos.map(videoContiner).join("");
        videoBox.insertAdjacentHTML("beforeend", htmlChunk);

        const allVideo = videoBox.querySelectorAll(".video");
        for(let i = currentIndex; i < allVideo.length; i++){
                const video = allVideo[i];
                observer.observe(video);
                video.addEventListener("play", () => {
                        document.querySelectorAll(".video").forEach(otherVideo => {
                                if(otherVideo !== video){
                                        otherVideo.pause();
                                }
                        });
                        
                });
        }
        currentIndex += videosPerPage;
};


//page down up 10 video loading start 
if(videoBox){
        loadMoreVideo();//fast 10video load

        const sentinel = document.createElement("div");
        sentinel.style.height = "20px";
        videoBox.after(sentinel);

        const scrollObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                        loadMoreVideo();
                }
        });

        scrollObserver.observe(sentinel);
};


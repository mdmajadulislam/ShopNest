const videoData = [
        "../assets/video/video1.mp4",
        "../assets/video/#infinitycastle(720p)(1).mp4",
        "../assets/video/#islamiccontent#islamicvideo#islamicshort#islamicstatus#Allahkaname#mashallah_ماشاءالله_#shorts(720p).mp4",
        "../assets/video/#islamicreminder_#automobile_#syedmukarrambari_#sunnah_#funny_#hadessmubarak_#foryou_#96(720p).mp4",
        "../assets/video/#islamicreminder_#foryou_#hadessmubarak_#motivation_#quotes(720p).mp4",
        "../assets/video/(360p).mp4",
        "../assets/video/21_November_2026(720p).mp4",
        "../assets/video/23_November_2026(720p).mp4",
        "../assets/video/24_November_2026(720p).mp4",
        "../assets/video/25_November,_2026(720p).mp4",
        "../assets/video/4_Qul_Best_Recitation_#quran_#duet_#TheQuran_#quranrecitation_#love_#surahyasinmubinkitakrar_#rec...(720p).mp4",
        "../assets/video/Allahu_Allahu____Azin_Vellila___Islamic_Vocals(720p).mp4",
        "../assets/video/Asma_Ul_Husna_Arabic_Calligraphy___99_Names_of_Allah(720p).mp4",
        "../assets/video/AURA_OF_MONSTER_ENERGY_☠️🔥___The_Energy_of_the_Fearless_👑___#monsterenergy_#shorts_#trending(720p).mp4",
        "../assets/video/greenscreen!#memes_#catmeme_#smartphone_#cat_#art_#halloween_#tocaadventure_#duet_#tocabocalovestory(720p).mp4",
        "../assets/video/Hacker_s_OS__Kali_Linux_সম্পর্কে_জানুন!(720p).mp4",
        "../assets/video/Imam_of_the_Kaaba_Sheikh_Abdur_Rahman_Al-Sudais,_Chief_Khatib_of_Makkah_#youtubeshorts_#makkah_#l...(720p).mp4",
        "../assets/video/Increased_love_for_prayer_#liza_#ProphetsSayings_#IslamicVideo_#Waz_#shortvideo_#islamicshorts(720p).mp4",
        "../assets/video/Is_Hong_Kong_living_in_2077_(720p).mp4",
        "../assets/video/localhost.mp4",
        "../assets/video/Never_leave_your_wife_alone_in_these_three_situations._#IslamicVideo(720p).mp4",
        "../assets/video/Never_lose_hope_in_Allah_s_mercy!_#islamicquotes_#viralshorts_#viralvideo_#foryou(720p).mp4",
        "../assets/video/Neymar_changed_his_run_up_like_10_times_😂_subscribe_and_like_for_more_videos_🤙(720p).mp4",
        "../assets/video/Neymar_Didn’t_Even_LOOK_At_The_Ball…_TWICE_😳👀🔥(720p).mp4",
        "../assets/video/Quran__Al-Mu_minun__84-87__Meccan_Surah_·_Juz_18_·_118_verses._#DailyQuran_#Almuminun_#shorts(720p).mp4",
        "../assets/video/Read_this_prayer_before_sleeping!_Don_t_forget_to_recite_this_prayer_🤲_Say_Insha_Allah_💝💖(720p).mp4",
        "../assets/video/Recite_a_prayer_10_times_while_in_prostration_during_Tahajjud_prayer_🤲#PleaseEveryoneSubscribe_#f...(720p).mp4",
        "../assets/video/Recite_these_4_Dhikr_frequently_every_day_🤲_Insha_Allah_🤲(720p).mp4",
        "../assets/video/She_Thought_It_Was_The_End_😂🔥(720p).mp4",
        "../assets/video/Supplication._#allah_#allahuakbar_#islamicvideo_#shorts_#shortvideo_#viral_#viralvideo_#ytshorts_...(720p).mp4",
        "../assets/video/Surah_As-Sajdah___The_Prostration___Verse_14____#SurahAsSajdah(720p).mp4",
        "../assets/video/Surah_At-Tin___Beautiful_QuranRecitationسورة_التين_#Shorts(720p).mp4",
        "../assets/video/The_7_types_of_people_Allah_loves_even_after_they_have_sinned-🗣️#creatorsearchinsights_#trendingq...(720p).mp4",
        "../assets/video/The_Adhan_cannot_be_a_cause_of_annoyance_for_anyone_#cannot_#(720p).mp4",
        "../assets/video/The_Cunning_Turkey_#geopolitics_#geography_#turkey(360p).mp4",
        "../assets/video/The_Future_Of_Education_Is_Already_Live_In_China_#education_#educationinchina_#appreciation(720p).mp4",
        "../assets/video/video1.mp4",
        "../assets/video/Whatever_mercy_Allah_opens,_none_can_hold_back_🤍_Surah_Fatir_1-8___سورة_فاطر_#shorts(720p).mp4",
        "../assets/video/Which_Napa_should_you_take_and_when__When_should_you_avoid_it_(720p).mp4",
        "../assets/video/Zayed_Al_Wafaa__Slowed_Reverb_(720p).mp4",
        "../assets/video/আপনার_SIM-এর_মালিক_কোন_দেশ_(720p).mp4",
        "../assets/video/ইসলামিক_ব্লাক_স্কিন_ভিডিও_#ইসলামিক_ভিডিও_#ওয়াজ_মাহফিল(720p).mp4",
        "../assets/video/কি_বুজলেন_🤔_পর্দা_থেকেও_সব_সম্ভব_#islamicvideo_#shorts_#status_#love_#allah_#like_#youtubeshorts(360p).mp4",
        "../assets/video/ফেসবুক_পেজ_-_আল্লাহর_সৃষ্টি_অপরুপ_❤️‍🩹_#shorts_#trending_#viral_#islamic_#youtubeshorts_#islamicvideo(720p).mp4",
        "../assets/video/প্রত্যেকেরই_আল্লাহর_দিকে_ফিরতে_হবে_ইসলামিক_ভিডিও_পেতে_সাবস্ক্রাইব_করুন#islamicvideo_#viralshorts(720p).mp4",
        "../assets/video/ভাই_নামাজ_কালাম_একসময়_পড়তাম_না_কই_#singga_#duet_#sportsingapore_#সব_#waz_#unfrezzmyaccount_#আম(720p).mp4",
        "../assets/video/সূরা_হাশরের_শেষ_এর_তিন_আয়াত(360p).mp4",
        "../assets/video/হুম_এটাই_#vairalshort_#islamicshorts(360p).mp4",
        "../assets/video/🤍_Ayatul_Kursi___Beautiful_Heart_Touching_Quran_Recitation___سورة_البقرة_255(720p).mp4",
        "../assets/video/🤍_Ayatul_Kursi_–_The_Greatest_Reminder_of_Allah’s_Power___Egzon_Ibrahimi___#ayatulkursi_#ytshorts(720p).mp4"
];

function videoContiner(video){
        return(
             `<div class="video-box">
                <video src=${video} class="video" controls muted loop playsinline></video>
                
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

const videos = videoBox.querySelectorAll(".video");
videos.forEach(video => {
        video.addEventListener("play", () => {
                videos.forEach(otherVideo => {
                        if(otherVideo !== video){
                                otherVideo.pause();
                        }
                });
                
        });
});


//scroll and play video 
const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
                const video = entry.target;
                if(entry.isIntersecting && entry.intersectionRatio >= 0.6){
                        videos.forEach(otherVideo => {
                                if(otherVideo !== video){
                                        otherVideo.pause();
                                }
                        });
                        video.play();
                }else{
                        video.pause();
                }
        });
},{
        threshold: 0.6
});
videos.forEach(video => {
        observer.observe(video);
});
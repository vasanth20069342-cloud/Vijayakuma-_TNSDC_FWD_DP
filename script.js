document.addEventListener('DOMContentLoaded', () => {
    // Get references to the HTML elements
    const videoPlayer = document.getElementById('videoPlayer');
    const videoFile = document.getElementById('videoFile');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');

    // Event listener for when a file is selected
    videoFile.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            // Create a URL for the video file
            const videoURL = URL.createObjectURL(file);
            // Set the video player's source to the new URL
            videoPlayer.src = videoURL;
            // Load the video data
            videoPlayer.load();
            console.log('Video loaded successfully.');
        }
    });

    // Event listener for the Play button
    playBtn.addEventListener('click', () => {
        if (videoPlayer.src) { // Check if a video is loaded
            videoPlayer.play();
            console.log('Playing video.');
        } else {
            console.log('Please select a video file first.');
        }
    });

    // Event listener for the Pause button
    pauseBtn.addEventListener('click', () => {
        videoPlayer.pause();
        console.log('Video paused.');
    });

    // Event listener for the Stop button
    stopBtn.addEventListener('click', () => {
        videoPlayer.pause();
        videoPlayer.currentTime = 0; // Rewind to the beginning
        console.log('Video stopped and rewound.');
    });
});
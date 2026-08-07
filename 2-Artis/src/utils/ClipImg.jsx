const ClipImg = () => {
    const imageUrl =
        "https://plus.unsplash.com/premium_photo-1784965917345-ecb701bec849?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const shapePath =
        "M39.04 0.499992C41.9308 0.500184 44.2744 2.84362 44.2744 5.73437C44.2744 8.07433 46.1609 9.96862 48.498 9.96874H79.0029C82.0407 9.96884 84.4999 12.4317 84.5 15.4687V90C84.5 93.0376 82.0376 95.5 79 95.5H48.1641C45.4636 95.4999 43.2747 93.3108 43.2744 90.6103C43.2744 88.4619 41.5322 86.7197 39.3838 86.7197H6C2.96243 86.7197 0.5 84.2573 0.5 81.2197V5.99999C0.500006 2.96243 2.96244 0.499992 6 0.499992H39.04Z";

    return (
        <svg
            className="image-card"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <clipPath id="imageClip">
                    <path d={shapePath} />
                </clipPath>
            </defs>

            <image
                href={imageUrl}
                x="0"
                y="0"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#imageClip)"
            />

            {/* White border */}
            <path d={shapePath} fill="none" strokeLinejoin="round" />
        </svg>
    );
};

export default ClipImg;

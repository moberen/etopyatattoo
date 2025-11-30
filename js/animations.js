// This file contains CSS animations for buttons and other interactive elements.

document.addEventListener("DOMContentLoaded", function() {
    // Pulse animation for the reservation button
    const reservationButton = document.querySelector(".reservation-button");
    
    if (reservationButton) {
        reservationButton.addEventListener("mouseover", function() {
            reservationButton.classList.add("pulse");
        });

        reservationButton.addEventListener("mouseout", function() {
            reservationButton.classList.remove("pulse");
        });
    }
});

// CSS for pulse animation
const style = document.createElement('style');
style.innerHTML = `
    .pulse {
        animation: pulse-animation 1s infinite;
    }

    @keyframes pulse-animation {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);
document.addEventListener("DOMContentLoaded", () => {
    const notficationElt = document.getElementById("selected");
    const marlAllReadBtn = document.querySelector(".part1 p");
    const seenSpan = document.querySelectorAll(".seen"); // initially fir unread notification
    const notifyContent = document.querySelectorAll(".comments");

    let selectedCount = parseInt(notficationElt.textContent);

    function updateSelectedCount() {
        notficationElt.textContent = selectedCount;
    }

    function handleClickNotificaton() {
        const seenSpan = this.querySelector(".seen");
        const isRead = seenSpan.style.display === 'none';

        if(isRead) { // if already read and clicked again, show the red btn 
            seenSpan.style.display = '';
            selectedCount++;
        }else{ // if unread , hide the red btn mark as read
            seenSpan.style.display = 'none';
            selectedCount--;
        }
        updateSelectedCount();
    }

    function markAllAsRead() {
        seenSpan.forEach(notifyList => {
            notifyList.style.display = 'none';
        });
        selectedCount = 0;
        updateSelectedCount();
    }

    notifyContent.forEach(notifyList => {
        notifyList.addEventListener("click" , handleClickNotificaton);
    });

    marlAllReadBtn.addEventListener("click", markAllAsRead);

    let initialUnreadCount = 0;
    seenSpan.forEach(Span => {
        if(Span.style.display !== 'none'){
            initialUnreadCount++;
        }
    });
    selectedCount = initialUnreadCount;
    updateSelectedCount();
})
function Footer() {
    return (
        <footer id="footer">
            <div id="route">
                <h3>Waiting for a station...</h3>
            </div>
            <div id="button">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M10 20a10 10 0 1 1 0-20a10 10 0 0 1 0 20M7.88 7.88l-3.54 7.78l7.78-3.54l3.54-7.78zM10 11a1 1 0 1 1 0-2a1 1 0 0 1 0 2"/></svg>
                <button id="myBtn">Explore the route</button>
            </div>
        </footer>
    )
}

export default Footer;


/*-- 
<div id="myModal" class="modal">
    <div id="top-part">
        <div id="back-button" class="close">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="m16.192 6.344l-4.243 4.242l-4.242-4.242l-1.414 1.414L10.535 12l-4.242 4.242l1.414 1.414l4.242-4.242l4.243 4.242l1.414-1.414L13.364 12l4.242-4.242z"/></svg>
        </div>
        <div id="title">
            <h1>Explore the route</h1>
        </div>
        <div class="subtitle">
            <h2>Northbound</h2>
        </div>
    </div>
    <div id="bottom-part">
        <div class="subtitle">
            <h2>Southbound</h2>
        </div>
    </div>
</div>

<script>
    var modal = document.getElementById("myModal");

    var btn = document.getElementById("myBtn");

    var span = document.getElementsByClassName("close")[0];

    btn.onclick = function() {
        modal.classList.add("show");
    }

    function closeModal() {
        modal.classList.remove("show");
    }

    span.onclick = closeModal;

    window.onclick = function(event) {
        if (event.target == modal) {
            closeModal();
        }
    }
</script>*/
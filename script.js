let bids = {};

function submitBid() {

    let name = document.getElementById("name").value;

    let amount = document.getElementById("bid").value;

    if (name === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    bids[name] = Number(amount);

    let biddersList = document.getElementById("biddersList");

    let li = document.createElement("li");

    li.innerText = `${name} bid $${amount}`;

    biddersList.appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("bid").value = "";
}

function findWinner() {

    let highestAmount = 0;
    let personName = "";

    for (let bidder in bids) {

        let bidsAmount = bids[bidder];

        if (bidsAmount > highestAmount) {

            highestAmount = bidsAmount;
            personName = bidder;
        }
    }

    document.getElementById("winner").innerText =
        `🏆 Winner is ${personName} with $${highestAmount}`;
}
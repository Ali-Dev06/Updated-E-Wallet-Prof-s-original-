import {getbeneficiaries ,finduserbyaccount,findbeneficiarieByid} from "../Model/database.js";
const user = JSON.parse(sessionStorage.getItem("currentUser"));
// DOM elements
const greetingName = document.getElementById("greetingName");
const currentDate = document.getElementById("currentDate");
const solde = document.getElementById("availableBalance");
const incomeElement = document.getElementById("monthlyIncome");
const expensesElement = document.getElementById("monthlyExpenses");
const activecards = document.getElementById("activeCards");

const transactionsList = document.getElementById("recentTransactionsList");
const transferBtn = document.getElementById("quickTransfer");
const transferSection = document.getElementById("transferPopup");
const closeTransferBtn = document.getElementById("closeTransferBtn");
const cancelTransferBtn = document.getElementById("cancelTransferBtn");
const beneficiarySelect = document.getElementById("beneficiary");
const sourceCard = document.getElementById("sourceCard");
const submitTransferBtn=document.getElementById("submitTransferBtn");

// Guard
if (!user) {
  alert("User not authenticated");
  window.location.href = "/index.html";
}

// Events
  transferBtn.addEventListener("click", handleTransfersection);
  closeTransferBtn.addEventListener("click", closeTransfer);
  cancelTransferBtn.addEventListener("click", closeTransfer);
  submitTransferBtn.addEventListener("click",handleTransfer)


// Retrieve dashboard data
const getDashboardData = () => {
  const monthlyIncome = user.wallet.transactions
    .filter(t => t.type === "credit")
    .reduce((total, t) => total + t.amount, 0);

  const monthlyExpenses = user.wallet.transactions
    .filter(t => t.type === "debit")
    .reduce((total, t) => total + t.amount, 0);

  return {
    userName: user.name,
    currentDate: new Date().toLocaleDateString("fr-FR"),
    availableBalance: `${user.wallet.balance} ${user.wallet.currency}`,
    activeCards: user.wallet.cards.length,
    monthlyIncome: `${monthlyIncome} MAD`,
    monthlyExpenses: `${monthlyExpenses} MAD`,
  };
};

function renderDashboard(){
const dashboardData = getDashboardData();
if (dashboardData) {
  greetingName.textContent = dashboardData.userName;
  currentDate.textContent = dashboardData.currentDate;
  solde.textContent = dashboardData.availableBalance;
  incomeElement.textContent = dashboardData.monthlyIncome;
  expensesElement.textContent = dashboardData.monthlyExpenses;
  activecards.textContent = dashboardData.activeCards;
}
// Display transactions
transactionsList.innerHTML = "";
user.wallet.transactions.forEach(transaction => {
  const transactionItem = document.createElement("div");
  transactionItem.className = "transaction-item";
  transactionItem.innerHTML = `
    <div>${transaction.date}</div>
    <div>${transaction.amount} MAD</div>
    <div>${transaction.type}</div>
    <div>${transaction.state}</div>
  `;
  transactionsList.appendChild(transactionItem);
});

}
renderDashboard();

// Transfer popup
function closeTransfer() {
  transferSection.classList.remove("active");
  document.body.classList.remove("popup-open");
}

function handleTransfersection() {
  transferSection.classList.add("active");
  document.body.classList.add("popup-open");
}

// Beneficiaries
const beneficiaries = getbeneficiaries(user.id);

function renderBeneficiaries() {
  beneficiaries.forEach((beneficiary) => {
    const option = document.createElement("option");
    option.value = beneficiary.id;
    option.textContent = beneficiary.name;
    beneficiarySelect.appendChild(option);
  });
}
renderBeneficiaries();
function renderCards() {
  user.wallet.cards.forEach((card) => {
    const option = document.createElement("option");
    option.value = card.numcards;
    option.textContent = card.type+"****"+card.numcards;
    sourceCard.appendChild(option);
  });
}

renderCards();

//###################################  Transfer  #####################################################//

// check function 

/* function checkUser(numcompte, callback) {
  setTimeout(() => {
    const destinataire = finduserbyaccount(numcompte);
    if (destinataire) {
      callback(destinataire);
    } else {
      console.log("Destinataire non trouvé");
    }
  }, 500);
}

function checkSolde(exp, amount, callback) {
  setTimeout(() => {
    const solde = exp.wallet.balance;
    if (solde >= amount) {
      callback("Solde suffisant");
    } else {
      callback("Solde insuffisant");
    }
  }, 400);
}

function updateSolde(exp, destinataire, amount, callback) {
  setTimeout(() => {  
    exp.wallet.balance -= amount;
    destinataire.wallet.balance += amount;
    callback("Solde mis à jour");
  }, 300);
}


function addtransactions(exp, destinataire, amount, callback) {
  setTimeout(() => { 
    // Transaction pour l'expéditeur (débit)
    const transactionDebit = {
      id: Date.now(),
      type: "debit",
      amount: amount,
      from: exp.name,
      to: destinataire.name,
      date: new Date().toLocaleDateString()
    };

    // Transaction pour le destinataire (crédit)
    const transactionCredit = {
      id: Date.now() + 1,
      type: "credit",
      amount: amount,
      from: exp.name,
      to: destinataire.name,
      date: new Date().toLocaleDateString()
    };

    user.wallet.transactions.push(transactionDebit);
    destinataire.wallet.transactions.push(transactionCredit);
    renderDashboard();
    callback("Transaction enregistrée");
  }, 200);
}


export function transferer(exp, numcompte, amount) {
  console.log("\n DÉBUT DU TRANSFERT ");

  // Étape 1: Vérifier le destinataire
  checkUser(numcompte, function afterCheckUser(destinataire) {
    console.log("Étape 1: Destinataire trouvé -", destinataire.name);

    // Étape 2: Vérifier le solde
    checkSolde(exp, amount, function afterCheckSolde(soldemessage) {
      console.log(" Étape 2:", soldemessage);

      if (soldemessage.includes("Solde suffisant")) {
        // Étape 3: Mettre à jour les soldes
        updateSolde(exp, destinataire, amount, function afterUpdateSolde(updatemessage) {
          console.log(" Étape 3:", updatemessage);

          // Étape 4: Enregistrer la transaction
          addtransactions(exp, destinataire, amount, function afterAddTransactions(transactionMessage) {
            console.log(" Étape 4:", transactionMessage);
            console.log(`Transfert de ${amount} réussi!`);
          });
        });
      }
    });
  });
}


function handleTransfer(e) {
 e.preventDefault();
  const beneficiaryId = document.getElementById("beneficiary").value;
  const beneficiaryAccount=findbeneficiarieByid(user.id,beneficiaryId).account;
  const sourceCard = document.getElementById("sourceCard").value;

  const amount = Number(document.getElementById("amount").value);

  
  transferer(user, beneficiaryAccount, amount);

} */


// Callbacks .... Promises (Zouhdi Ali) : 



function checkUser(numcompte) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const beneficiary = finduserbyaccount(numcompte);
            if (!beneficiary) {
                reject("Beneficiary not found");
                return;
            }
            resolve(beneficiary);
        }, 2000);
    });
}


function checkSolde(expediteur, amount) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (expediteur.wallet.balance < amount) {
                reject("Insufficient balance");
                return;
            }
            resolve();
        }, 3000);
    });
}

function updateSolde(expediteur, destinataire, amount) {
    return new Promise((resolve) => {
        setTimeout(() => {
            expediteur.wallet.balance -= amount;
            destinataire.wallet.balance += amount;
            resolve();
        }, 200);
    });
}

function addtransactions(expediteur, destinataire, amount) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const credit = {
                id: Date.now(),
                type: "credit",
                amount: amount,
                date: new Date().toLocaleString(),
                from: expediteur.name
            };
            const debit = {
                id: Date.now(),
                type: "debit",
                amount: amount,
                date: new Date().toLocaleString(),
                to: destinataire.name
            };
            expediteur.wallet.transactions.push(debit);
            destinataire.wallet.transactions.push(credit);
            resolve();
        }, 3000);
    });
}

// **************************************transfer***************************************************//
// Je peux ajouter une variable globale pour au lieu de transferer destinatiaire chaque fois , la variable est toujopurs accessible 

function transfer(expediteur, numcompte, amount) {
    checkUser(numcompte).then(function(destinataire) {

        return checkSolde(expediteur, amount).then(function() {

            return updateSolde(expediteur, destinataire, amount).then(function() {

                return addtransactions(expediteur, destinataire, amount).then(function() {
                    console.log("Transfert effectué avec succès !");
                });
            });
        });
    }).catch(function(err) {
        console.log(err);
    });
}


function handleTransfer(e) {
 e.preventDefault();
  const beneficiaryId = document.getElementById("beneficiary").value;
  const beneficiaryAccount=findbeneficiarieByid(user.id,beneficiaryId).account;
  const sourceCard = document.getElementById("sourceCard").value;

  const amount = Number(document.getElementById("amount").value);

transfer(user, beneficiaryAccount, amount);

} 

// Partie de Recharge fonctionnalite Ajoutee :

// DOM  : Rechargement

const OpenRecharge = document.getElementById("quickTopup");
const popupRecharge  = document.getElementById("topupPopup");
const CloseRecharger= document.getElementById("closeTopupBtn");
const annulerRecharge= document.getElementById("cancelTopupBtn");
const selectionCarte= document.getElementById("topupCard");
const formulaireRecharge = document.getElementById("topupForm");
const ErrRech   = document.getElementById("topupError");

OpenRecharge.addEventListener("click", ouvrirPopup);
CloseRecharger.addEventListener("click", fermerPopup);
annulerRecharge.addEventListener("click", fermerPopup);
formulaireRecharge.addEventListener("submit", HandleRecharger);

function ouvrirPopup() {
    popupRecharge.classList.add("active");
    document.body.classList.add("popup-open");
    afficherCartes(); 
}

function fermerPopup() {
    popupRecharge.classList.remove("active");
    document.body.classList.remove("popup-open");
    formulaireRecharge.reset(); 
    ErrRech.style.display = "none"; 
}

function afficherCartes() {
    selectionCarte.innerHTML = '<option value="" disabled selected>Choisir une carte</option>';
    user.wallet.cards.forEach((carte) => {
        const option = document.createElement("option");
        option.value = carte.numcards;
        option.textContent = `${carte.type.toUpperCase()} **** ${carte.numcards.slice(-4)} (Solde: ${carte.balance} MAD)`;
        selectionCarte.appendChild(option);
    });
}

function VerifierCarte(numCarte) {
    return new Promise((resolve, reject) => {
        const carte = user.wallet.cards.find(c => c.numcards === numCarte);
        if (!carte) {
            reject("Choisir Une carte !!!");
        } else if (new Date(carte.expiry) < new Date()) {
            reject("Card Expired.");
        } else {
            resolve(carte);
        }
    });
}

function VerifierDonnes(carte, montant) {
    return new Promise((resolve, reject) => {
        if (!montant || montant < 10) {
            reject("  montant minimum de recharge : 10 MAD.");
        } else if (montant > 5000) {
            reject(" montant maximum de recharge : 5000 MAD.");
        } else if (carte.balance < montant) {
            reject("Solde insuffi dans la carte !!");
        } else {
            resolve();
        }
    });
}

function updateSoldeRecharge(carte, montant) {
    return new Promise((resolve) => {
        user.wallet.balance += montant;
        carte.balance -= montant;
        resolve();
    });
}

function addTransactionRecharge(carte, montant, state) {
    return  new Promise((resolve) => {
        const nouvelleTransaction = {
            id: Date.now(),
            type: "Recharge",
            amount: montant,
            date: new Date().toLocaleDateString("fr-FR"),
            from: carte ? carte.numcards : "Inconnu",
            to: "Mon Wallet",
            state: state 
        };
        
        user.wallet.transactions.unshift(nouvelleTransaction);
        sessionStorage.setItem("currentUser", JSON.stringify(user));
        resolve();
    });
}

function recharge(numCarte, montant) {
    let carteValide; 

    VerifierCarte(numCarte).then(function(carte) {
        carteValide = carte;
        return VerifierDonnes(carteValide, montant);

    }).then(function() {
        return updateSoldeRecharge(carteValide, montant);

    }).then(function() {
        return addTransactionRecharge(carteValide, montant, "success");

    }).then(function() {
        alert("Compte recharge avec succees !");
        renderDashboard();

    }).catch(function(erreurExacte) {
        ErrRech.textContent = erreurExacte;
        ErrRech.style.display = "block";
    });
}

function HandleRecharger(e) {
    e.preventDefault();
    const montant = Number(document.getElementById("topupAmount").value);
    const numCarte = selectionCarte.value;

    recharge(numCarte, montant);
}
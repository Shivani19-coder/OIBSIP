
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #0f172a, #334155);
}

.calculator {
    width: 350px;
    padding: 25px;
    background: #1e293b;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

h1 {
    color: white;
    text-align: center;
    margin-bottom: 20px;
}

#display {
    width: 100%;
    height: 70px;
    margin-bottom: 20px;
    padding: 15px;
    border: none;
    border-radius: 10px;
    background: #0f172a;
    color: #38bdf8;
    font-size: 30px;
    text-align: right;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    height: 60px;
    border: none;
    border-radius: 10px;
    background: #334155;
    color: white;
    font-size: 20px;
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    background: #475569;
}

.operator {
    background: #0e7490;
}

.clear, .delete {
    background: #dc2626;
}

.equal {
    background: #16a34a;
    grid-row: span 2;
    height: auto;
}

.zero {
    grid-column: span 2;
}

@media (max-width: 400px) {
    .calculator {
        width: 90%;
        padding: 18px;
    }
}

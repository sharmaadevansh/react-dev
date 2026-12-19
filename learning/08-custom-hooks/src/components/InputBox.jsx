function InputBox({label, amount, onAmountChange,currency, onCurrencyChange}){

    return (
        <>
        <div>

            <h3> {label} </h3>
            <input className="border-2 border-gray-300 rounded-md p-2"
            type = "number" placeholder="Enter amount"
            value = {amount}
            onChange = {(event) => onAmountChange(event.target.value)}>
                </input>
            <select
            value = {currency}
            onChange = {(event) => onCurrencyChange(event.target.value)}   >
            <option value = "USD">USD</option>
            <option value = "EUR">EUR</option>
            <option value = "IND">INR</option>
            </select>

            
            
            
            
                    </div>
        
        
        
        </>
    );
};

export default InputBox;
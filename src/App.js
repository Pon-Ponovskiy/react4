import React, { useState, useEffect } from "react";
import './index.css';
import Block from './components/Block'
import { RUB_RATES } from './constants/Constants'

function App(){

    const [rates, setRates] = useState({})
    const [fromCurrency, setFromCurrency] = useState('RUB')
    const [toCurrency, setToCurrency] = useState('USD')
    const [fromPrice, setFromPrice] = useState(0)
    const [toPrice, setToPrice] = useState(0)

    useEffect(() => { fetch('https://www.cbr-xml-daily.ru/latest.js') 
        .then(res => res.json()) 
        .then(json => { setRates(json.rates); })
        .catch((err) => { console.log(err); }); }, [])

    const onChangeFromPrice = (value)=>{
           setFromPrice(value);
           const price = fromCurrency === 'RUB' ? Number(value) * rates[toCurrency] : Number(value) / rates[fromCurrency]
           const result = toCurrency === 'RUB' ? price * RUB_RATES : price * rates[toCurrency]
           setToPrice(toCurrency === 'RUB' || fromCurrency === 'RUB' ? price : result)
    }

    const onChangeToPrice = (value)=>{
        setToPrice(value)
        const result = (rates[fromCurrency] / rates[toCurrency]) * Number(value);
        setFromPrice(result);
    }

    useEffect(() => {
        onChangeFromPrice(fromPrice)
    }, [fromCurrency, fromPrice])


    return(
        <div className="App">
            <Block currency={fromCurrency} onChangeCurrency={setFromCurrency} value={fromPrice} onChangeValue={onChangeFromPrice}/>
            <Block currency={toCurrency} onChangeCurrency={setToCurrency} value={toPrice} onChangeValue={onChangeToPrice}/>
        </div>
    )
}



export default App;
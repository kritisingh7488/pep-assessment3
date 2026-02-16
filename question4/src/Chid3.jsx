function TempreatureInput({label,value,onChange}){
    return(
        <div className="flex gap-0.5 p-1">
            <label>{label}:</label>
            <input type="number" value={value} onChange={(e) => onChange(e.target.value)} className="border-2"/>
        </div>
    )
}
export default TempreatureInput;    
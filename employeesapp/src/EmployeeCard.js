import Styles from "./EmployeeCard.module.css";

function EmployeeCard(props) {
    const theme = props.theme;

    return (
        <div className={Styles.Card}>
            <h3>{props.employee.name}</h3>
            <p>{props.employee.email}</p>
            <p>{props.employee.phone}</p>

            <p>
                <button type="button" className={theme}>Edit</button>{" "}
                <button type="button" className={theme}>Delete</button>
            </p>
        </div>
    );
}

export default EmployeeCard;
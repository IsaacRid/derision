import Stats from "../Stats.jsx"
import Countdown from "../Countdown.jsx"
import History from "../History.jsx"

export default function Dashboard(props) {
    return (
        <section id="dashboard">
            <Stats {...props} />
            <Countdown {...props} />
            <History {...props} />
        </section>
    )
}
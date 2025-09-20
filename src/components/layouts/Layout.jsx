export default function Layout(props) {
    console.log(props)
    const { children } = props

    return (
        <>
            <header>
                <h1 className="text-gradient">Derision</h1>
            </header>
            <main>
                {children}
            </main>
            <footer>
                <small>Created by </small>
                <a target="_blank" href="https://github.com/IsaacRid">
                    <img alt="pfp" src="https://avatars.githubusercontent.com/u/196744476?v=4"></img>
                    <p>@IsaacRid</p>
                    <i className="fa-brands fa-github"></i>
                </a>
            </footer>
        </>
    )
}
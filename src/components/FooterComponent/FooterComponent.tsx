import "./FooterComponent.css"




function FooterComponent() {



    return (
        <>
            <footer className="text-white mt-auto footer-container py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-5">
                            <h5 className="mb-2"><i className="bi bi-stars me-2"></i>Report Page</h5>
                            <p className="small opacity-75 mb-0">Report some violate content by handmade</p>
                        </div>
                        <div className="col-6 col-lg-3">
                            <h6 className="text-uppercase small fw-bold mb-3 opacity-75">Platform</h6>
                            <ul className="list-unstyled small">
                                <li className="mb-2"><a className="link-light text-decoration-none opacity-75" href="#">Facebook</a></li>
                                <li className="mb-2"><a className="link-light text-decoration-none opacity-75" href="#">YouTube</a></li>
                                <li className="mb-2"><a className="link-light text-decoration-none opacity-75" href="#">X</a></li>
                            </ul>
                        </div>
                        <div className="col-6 col-lg-4">
                            <h6 className="text-uppercase small fw-bold mb-3 opacity-75">Contact email</h6>
                            <form className="d-flex gap-2" action="#">
                                <input type="email" className="form-control form-control-sm" placeholder="you@example.com" aria-label="Email" />
                                    <button className="btn btn-light btn-sm flex-shrink-0 fw-semibold" type="submit">Join</button>
                            </form>
                        </div>
                    </div>
                    <div className="border-top border-white border-opacity-25 pt-3 mt-4 small opacity-75">&copy; 2026 Acme Cloud</div>
                </div>
            </footer>
        </>
    )
}

export default FooterComponent

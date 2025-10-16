export function Header() {

  return (
    <>
      <section className="header-wrapper">
        <section className="logo-wrapper">
          <h1 className="logo">Password Manager</h1>
        </section>
        <section className="navigation-wrapper">
          <ul className="navigation">
            <li className="navigation-item">Dashboard</li>
            <li className="navigation-item">Password Health</li>
            <li className="navigation-item">Import & Export</li>
          </ul>
        </section>
        <section className="profile-wrapper">
          <div className="profile-image">N</div>
        </section>
      </section>
    </>
  );
};
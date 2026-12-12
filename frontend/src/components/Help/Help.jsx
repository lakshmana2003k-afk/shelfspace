import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import "./Help.css";

function HelpSection({ id, title, children }) {
  return (
    <details id={id} className="help-section">
      <summary>
        <h2>{title}</h2>
      </summary>
      <div className="help-body">{children}</div>
    </details>
  );
}

HelpSection.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

function Help() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Help · ShelfSpace";
  }, []);

  // Open and scroll to the section named in the URL, e.g. /help#overdue
  useEffect(() => {
    if (!location.hash) return;
    const section = document.getElementById(location.hash.slice(1));
    if (section) {
      section.open = true;
      section.scrollIntoView();
    }
  }, [location.hash]);

  return (
    <main className="help-page">
      <h1>Help</h1>
      <p className="help-sub">Pick a topic to see step-by-step instructions.</p>

      <HelpSection id="getting-started" title="Get started">
        <ol>
          <li>
            On the home page, choose <strong>Sign up</strong> and enter your
            name, email and a password.
          </li>
          <li>
            After the confirmation message, <strong>Log in</strong> with the
            same email and password.
          </li>
          <li>
            You&apos;ll land on <strong>My Library</strong>, your home base.
          </li>
        </ol>
      </HelpSection>

      <HelpSection id="add-item" title="Add an item to your library">
        <ol>
          <li>
            Go to <strong>My Library</strong> and choose{" "}
            <strong>Add an item</strong>.
          </li>
          <li>Pick a book, movie, video game or tabletop game.</li>
          <li>Fill in its details and save.</li>
        </ol>
      </HelpSection>

      <HelpSection id="browse" title="Find, update or delete an item">
        <ol>
          <li>
            Go to <strong>My Library</strong> and choose{" "}
            <strong>Browse library</strong>.
          </li>
          <li>Search by title, or filter by type.</li>
          <li>
            Use <strong>Update</strong> or <strong>Delete</strong> on any item.
            Deleted something by mistake? Choose <strong>Undo</strong> in the
            message that appears.
          </li>
          <li>
            To see items grouped as Wishlist, In Progress and Finished, choose{" "}
            <strong>View by status</strong> on My Library.
          </li>
        </ol>
      </HelpSection>

      <HelpSection id="lend" title="Lend an item">
        <ol>
          <li>
            Go to <strong>Lending</strong> and choose{" "}
            <strong>+ Add Loan</strong>.
          </li>
          <li>Choose the item and type the borrower&apos;s name.</li>
          <li>
            The loan date is today and the due date is two weeks later. Change
            them if you need to.
          </li>
          <li>
            Choose <strong>Add loan</strong>.
          </li>
        </ol>
      </HelpSection>

      <HelpSection id="overdue" title="See what's overdue">
        <ol>
          <li>
            On <strong>Lending</strong>, choose the <strong>Overdue</strong>{" "}
            card.
          </li>
          <li>
            Choose <strong>Soonest due first</strong> in the Sort menu to see
            the most urgent loans at the top.
          </li>
          <li>Use the search box to find a borrower or item by name.</li>
        </ol>
        <p>
          A loan becomes overdue on its own once its due date passes. You
          don&apos;t need to update anything.
        </p>
      </HelpSection>

      <HelpSection id="return" title="Mark a loan returned, edit or delete it">
        <ul>
          <li>
            <strong>Mark Returned</strong>: when the item comes back.
          </li>
          <li>
            <strong>Edit Details</strong>: fix a name, email or date, then
            choose <strong>Save changes</strong>.
          </li>
          <li>
            <strong>Delete</strong>: removes the loan entirely. This can&apos;t
            be undone.
          </li>
        </ul>
      </HelpSection>

      <HelpSection id="statuses" title="What the loan statuses mean">
        <dl>
          <dt>Active</dt>
          <dd>Lent out and not yet due.</dd>
          <dt>Overdue</dt>
          <dd>Lent out and past its due date.</dd>
          <dt>Returned</dt>
          <dd>Back on your shelf.</dd>
        </dl>
      </HelpSection>

      <p className="help-more">
        Still stuck? <Link to="/">Back to the home page</Link>
      </p>

      <footer className="help-credits">
        <p>
          Icons by <a href="https://www.flaticon.com/uicons">Flaticon</a>.
        </p>
      </footer>
    </main>
  );
}

export default Help;

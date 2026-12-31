import BannerPlane from "@/components/BannerPlane";
import { CellTower, Clinic, Hills, Library } from "@/components/Landscape";
import Rerank from "@/components/Rerank";
import TextThread from "@/components/TextThread";
import { links, site } from "@/data/site";

// From web/data/results.json in the Telco-Customer-Churn repo, so they match its live site.
const CHURNED = 199;
const CAUGHT = { xgboost: 145, network: 126 };

const F1 = [
  ["XGBoost", 0.658],
  ["Neural network", 0.630],
  ["Logistic regression", 0.547],
] as const;

export default function Page() {
  return (
    <>
      <header className="hero">
        <nav aria-label="Main">
          <a href="#rag">RAG</a>
          <a href="#receptadesk">ReceptaDesk</a>
          <a href="#churn">Telco Churn</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <BannerPlane name={site.name} />
        <div className="intro">
          <p>
            I’m an AI engineer who builds LLM apps and the data systems behind them, then tests them until I know where they break.
          </p>
          <p className="actions">
            <a className="button" href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
          </p>
        </div>
        <div className="ground">
          <Hills />
          <ul>
            <li><a href="#rag"><Library /><b>RAG</b><span>Answers from a small library</span></a></li>
            <li><a href="#receptadesk"><Clinic /><b>ReceptaDesk</b><span>Texts back missed calls</span></a></li>
            <li><a href="#churn"><CellTower /><b>Telco Churn</b><span>Predicts who will leave</span></a></li>
          </ul>
        </div>
      </header>

      <main>
        <section id="rag" className="band rag">
          <div className="copy">
            <h2>RAG from scratch</h2>
            <p>
              A question-answering app over 25 Wikipedia articles about AI. I built each stage myself, without a RAG framework, and scored every change against 67 test questions.
            </p>
            <p>
              Two searches, one by meaning and one by keyword, shortlist 20 passages. A second model then reads each one next to the question and keeps the best five. That reranking step helped the search more than anything else I tried.
            </p>
            <dl className="figures">
              <div><dt>Questions where search found the facts</dt><dd>55 of 56</dd></div>
              <div><dt>Questions answered correctly</dt><dd>51 of 56</dd></div>
              <div><dt>Unanswerable questions it declined</dt><dd>11 of 11</dd></div>
              <div><dt>Model cost for 1,000 questions</dt><dd>$0.04</dd></div>
            </dl>
            <p className="note">Results use Amazon Nova Micro. An AI assistant graded the answers, and I haven’t checked the grades by hand yet.</p>
            <p className="actions">
              <a className="button" href={links.ragApp}>Open the live app</a>
              <a href={links.ragCode}>Read the code and write-up</a>
            </p>
            <p className="built">Python, sentence embeddings, BM25, a cross-encoder reranker, AWS Bedrock</p>
          </div>
          <Rerank />
        </section>

        <section id="receptadesk" className="band recepta">
          <TextThread />
          <div className="copy">
            <h2>ReceptaDesk</h2>
            <p>
              An AI receptionist for chiropractic clinics. When the front desk misses a call, it texts the caller back, answers their questions and books the visit.
            </p>
            <p>
              Bookings sync with Google Calendar and Cliniko. For any other scheduling system, it hands staff a prepared case to confirm.
            </p>
            <p>
              The conversation here is a script. The live demo has the real AI, so try to throw it off. Use made-up details.
            </p>
            <p className="actions">
              <a className="button" href={links.receptaDemo}>Text the live demo</a>
              <a href={links.receptaDashboard}>See the clinic dashboard</a>
            </p>
            <p className="built">Next.js, TypeScript, Postgres, AWS Lambda</p>
          </div>
        </section>

        <section id="churn" className="band churn">
          <div className="copy">
            <h2>Telco Churn</h2>
            <p>
              Which phone customers are about to leave? I compared three models on about 7,000 customer records: logistic regression written by hand in NumPy, a neural network and XGBoost.
            </p>
            <p>
              XGBoost scored best, and trained in 0.10 seconds against 5.67 for the neural network. More complex didn’t mean better. The live site runs the trained model in your browser, so you can change a customer’s details and watch the prediction move.
            </p>
            <div className="bars" role="img" aria-label={`F1 scores: ${F1.map(([n, v]) => `${n} ${v}`).join(", ")}`}>
              <p>F1 score, where 1 is perfect</p>
              {F1.map(([name, value]) => (
                <div key={name}>
                  <span>{name}</span>
                  <i><b style={{ width: `${value * 100}%` }} /></i>
                  <span>{value.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <p className="actions">
              <a className="button" href={links.churnApp}>Try the model</a>
              <a href={links.churnCode}>Read the code and results</a>
            </p>
            <p className="built">Python, NumPy, TensorFlow, scikit-learn, XGBoost</p>
          </div>
          <figure className="leavers">
            <figcaption>
              <b>{CAUGHT.xgboost} of {CHURNED}</b> customers who left were flagged by XGBoost. The neural network flagged {CAUGHT.network}. XGBoost also raised a false alarm on 97 of the 504 who stayed.
            </figcaption>
            <div className="people" aria-hidden>
              {Array.from({ length: CHURNED }, (_, i) => (
                <i key={i} className={i < CAUGHT.xgboost ? "caught" : ""} />
              ))}
            </div>
            <p className="key"><span><i className="caught" /> Flagged</span><span><i /> Missed</span></p>
          </figure>
        </section>

        <section id="experience" className="band experience">
          <div className="copy">
            <h2>Experience</h2>
            <h3>Certifications</h3>
            <ul>
              <li>Anthropic Certified Claude Developer (Foundations)</li>
              <li>Anthropic Certified Claude Associate (Foundations)</li>
            </ul>
          </div>
          <ol className="jobs">
            <li>
              <h3>Deloitte</h3>
              <p className="role">Solution Analyst, Software Engineering <span>Sep 2026 to now</span></p>
              <p>I build Power Apps dashboards that show leadership how projects are doing in one place, and the Power Automate flows that bring the data together.</p>
            </li>
            <li>
              <h3>ReceptaDesk</h3>
              <p className="role">Founder and Software Engineer <span>May to Aug 2026</span></p>
              <p>My startup. I built and deployed its <a href="#receptadesk">AI receptionist</a> on my own. If a model goes down, it tries up to seven US regions, then opens a case for staff so the text isn’t dropped. My safety tests caught it offering to book a made-up patient with chest pain. I fixed that, and it then passed all 56 checks.</p>
            </li>
            <li>
              <h3>Scratch Odds</h3>
              <p className="role">Software Engineer Intern <span>Jan to Apr 2026</span></p>
              <p>I used Claude to read lottery tickets and prize tables from images and PDFs. A cheaper model went first and handled about 90% of them. Anything that failed a check, such as percentages that didn’t add up to 100, went to a stronger one.</p>
            </li>
          </ol>
        </section>
      </main>

      <footer id="about" className="band about">
        <h2>About me</h2>
        <div>
          <p>
            I graduated in computer science from Florida State in May 2026. I’ve built a RAG system that shows how it finds its answers and an AI receptionist for clinics. I like working on the whole path, from messy data to an answer people can trust.
          </p>
          <p>
            Away from the keyboard I produce music, climb and ski. I also earned my private pilot license in 2022, which explains the plane.
          </p>
          <p className="actions">
            <a className="button" href={site.linkedin}>Message me on LinkedIn</a>
            <a href={site.github}>More projects on GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
}

import { useSkills } from "../hooks/useSkills";

export default function Skill() {
  const { grouped } = useSkills();

  return (
    <section className="tech-stack-sec" id="skills">
      <div className="section-title">
        <h2>
          Skills & <span className="highlight">Tools</span>
        </h2>
        <p>Kelompok kemampuan teknis yang saya kuasai dan gunakan.</p>
      </div>

      {grouped.map((category) => (
        <div className="skill-category-group" key={category.id}>
          <h3 className="category-heading">
            <i className={category.icon}></i> {category.heading}
          </h3>
          <div className="tech-grid">
            {category.items.map((item) => (
              <div className="tech-item" key={item.id}>
                <i className={item.icon}></i>
                <span>{item.name}</span>
                <small>{item.description}</small>
                <div className="skill-bar-track">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
                <small className="skill-bar-percent">{item.level}%</small>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

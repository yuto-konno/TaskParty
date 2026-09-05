import { Heading, Text, Toggle, Button } from "../../../../components";
import "./Display.css";

const DisplayPanel = ({ contrast, setContrast, largerText, setLargerText }) => {
  return (
    <section className="ac_panel">
      <Heading as="h2" size="sm" className="ac_panelTitle">Display</Heading>

      <div className="ac_row ac_row_column">
        <div className="ac_rowText">
          <Text bold className="ac_rowLabel">Contrast</Text>
          <Text variant="muted" size="sm" className="ac_rowDesc">
            High contrast uses bright yellow on pure black with heavier borders.
          </Text>
        </div>
        <div className="ac_boxGroup" role="group" aria-label="Contrast mode">
          <Button
            variant="secondary"
            className={
              contrast === "standard"
                ? "ac_contrastBox ac_contrastBox_active"
                : "ac_contrastBox"
            }
            onClick={() => setContrast("standard")}
          >
            Standard
          </Button>
          <Button
            variant="secondary"
            className={
              contrast === "high"
                ? "ac_contrastBox ac_contrastBox_active"
                : "ac_contrastBox"
            }
            onClick={() => setContrast("high")}
          >
            High
          </Button>
        </div>
      </div>

      <div className="ac_row">
        <div className="ac_rowText">
          <Text bold className="ac_rowLabel">Larger text</Text>
          <Text variant="muted" size="sm" className="ac_rowDesc">
            Scales the whole interface, not just body copy.
          </Text>
        </div>
        <Toggle
          label="Larger text"
          checked={largerText}
          onChange={(e) => setLargerText(e.target.checked)}
        />
      </div>
    </section>
  );
};

export default DisplayPanel;
import type { SceneId } from "./physics-scenes";

type Topic = {
  section: string;
  title: string;
  text: string;
  equation?: string;
  figures: [scene: SceneId, frame: number, caption: string, part: number][];
};

// Section numbers follow the third edition. Figures and examples belong to these notes.
export const chapterTopics: Record<string, Topic[]> = {
  "phys-ch4-moments": [
    {
      section: "4.1", title: "The moment of a force",
      text: "A force is a push or pull. A pivot is the point something turns around. On a door, that’s the hinge. A moment measures how strongly a force tries to turn the door.",
      equation: "Moment (N m) = force (N) × perpendicular distance (m)",
      figures: [
        ["door", 1, "Near the hinge, a 10 N push gives 10 × 0.2 = 2 N m.", 0],
        ["door", 3, "At the handle the same push gives 10 × 0.8 = 8 N m. Four times the distance gives four times the turn.", 0],
      ],
    },
    {
      section: "4.2", title: "Calculating moments",
      text: "Extend the force arrow into a line. Measure the shortest gap from the pivot to that line. It meets the line at 90°. On a balanced beam, the clockwise and anticlockwise moments match. The pushes must also balance for equilibrium.",
      figures: [
        ["angle", 2, "The handle is 30 cm long. Only the 15 cm right-angle gap counts. 20 × 0.15 = 3 N m.", 1],
        ["beam", 3, "Left turn, 6 × 4 = 24 N m. Right turn, 8 × 3 = 24 N m. The support pushes up with 14 N.", 2],
        ["ruler", 2, "A uniform ruler’s own weight acts halfway along it. Count its turn even when the pivot is off centre.", 3],
      ],
    },
    {
      section: "4.3", title: "Stability and centre of gravity",
      text: "Draw the whole weight as one downward arrow through the centre of gravity. When the arrow falls inside the base, weight pulls the object upright. A lower centre and a wider base let it tilt farther.",
      figures: [
        ["plumb", 3, "Hang the card from two different holes. Trace the weighted string each time. The lines cross at the centre of gravity.", 4],
        ["tip", 3, "The weight line has passed the edge. Now the weight turns the bottle further over.", 4],
      ],
    },
  ],
  "phys-ch5-matter": [
    {
      section: "5.1", title: "Forces acting on solids",
      text: "Opposite forces can stretch, squash or bend a solid even when it stays in place. Remove the force to find out if the change was elastic. An elastic object returns to its original shape. A permanent change is called plastic deformation.",
      figures: [["recovery", 3, "Compare the unloaded ends with the starting marks. The spring returns to its mark. The wire stays longer.", 0]],
    },
    {
      section: "5.2", title: "Stretching springs",
      text: "Measure from the same fixed point each time. Read the ruler at eye level to avoid shifting the reading. Subtract the original length before you calculate stiffness.",
      equation: "Extension = loaded length − original length",
      figures: [
        ["stretch", 0, "Before loading, mark 12 cm. The spring has length but its extension is zero.", 0],
        ["stretch", 2, "The end now reaches 15 cm. The extra 3 cm is 0.03 m.", 0],
      ],
    },
    {
      section: "5.3", title: "Spring constant and the limit of proportionality",
      text: "A stiffer spring needs more force for the same stretch. The spring constant k tells you the force per metre of extension. While the force–extension graph is a straight line through zero, doubling the force doubles the extension.",
      equation: "Force (N) = spring constant (N/m) × extension (m)",
      figures: [
        ["stiffness", 2, "Under 6 N, A stretches half as far as B. That makes A twice as stiff.", 1],
        ["graph", 3, "The 8 N point is off the straight line. A constant k no longer predicts the stretch. Unload to check recovery.", 2],
      ],
    },
  ],
  "phys-ch6-energy": [
    {
      section: "6.1", title: "Energy stores",
      text: "Energy is measured in joules (J). A store tells you where to account for energy. Moving objects have kinetic energy. Lifting an object adds gravitational potential energy. Stretching a spring adds elastic potential energy.",
      figures: [
        ["catalogue", 1, "A spring can release energy when it returns to shape. A battery supplies energy from its chemical store.", 0],
        ["catalogue", 3, "Faster random particle motion means more internal energy. Separated charges and atomic nuclei can also store energy.", 0],
      ],
    },
    {
      section: "6.2", title: "Energy transfers",
      text: "Energy can move by mechanical work, an electric current, heating or waves. Name the store that decreases, how energy moves, and the store that increases.",
      figures: [
        ["transfers", 0, "A hand pushes a cart. Mechanical work makes the cart speed up.", 0],
        ["transfers", 3, "Light carries energy from the Sun to a cell. The cell can then supply a current.", 0],
      ],
    },
    {
      section: "6.3", title: "Conservation and efficiency",
      text: "Energy cannot be created or destroyed. Include the surroundings in your total. In a Sankey diagram, wider arrows mean more energy. Follow the branch that does the intended job to find the useful output.",
      equation: "Efficiency (%) = useful output ÷ total input × 100",
      figures: [
        ["stores", 2, "The ball loses 50 J of height energy. It gains 45 J of motion energy. The other 5 J warms the surroundings.", 0],
        ["split", 3, "Only 50 of the lamp’s 200 J becomes light. That is one quarter, or 25%.", 3],
      ],
    },
    {
      section: "6.4", title: "Energy calculations",
      text: "Use mass m in kilograms, speed v in metres per second and vertical height change h in metres. Near Earth, g is about 9.8 newtons per kilogram. Squaring the speed means multiplying it by itself.",
      equation: "Kinetic energy = ½mv²     •     Height energy gained = mgh",
      figures: [
        ["speed", 3, "Double the speed from 3 to 6 m/s. The square grows from 9 to 36 cells. The energy quadruples.", 1],
        ["drop", 1, "With no air resistance, halfway down the 5 m drop half the original 98 J has become movement.", 2],
      ],
    },
  ],
  "phys-ch7-resources": [
    {
      section: "7.1", title: "The energy we use",
      text: "A turbine is a wheel turned by a flowing gas or liquid. A generator turns that movement into an electrical supply. Burning fuel or splitting atomic nuclei can heat water to make steam. A solar cell works directly from light.",
      figures: [
        ["steam", 1, "Steam turns blades connected to the generator. Moving river water can turn the blades directly.", 1],
        ["school", 2, "A school can use energy stored in a battery after sunset. It needs a backup if the battery runs out.", 3],
      ],
    },
    {
      section: "7.2", title: "Tracing energy back to its source",
      text: "Renewable resources are replenished naturally. Sunlight drives wind, waves, plant growth and the water cycle. Coal also came from plants, but takes millions of years to form. Compare how quickly each supply returns with how fast we use it.",
      figures: [
        ["wind", 0, "Uneven heating sets air moving. That moving air can turn a wind turbine.", 0],
        ["origins", 2, "Tides depend mainly on the Moon’s pull. Heat inside Earth and nuclear fuel are two more sources independent of sunlight.", 2],
      ],
    },
  ],
  "phys-ch8-workpower": [
    {
      section: "8.1", title: "Doing work",
      text: "Work is energy transferred when a force acts through a distance. Look at the direction of the force. Count only the movement along it. One newton acting along one metre transfers one joule.",
      figures: [
        ["work", 1, "A push of 80 N moves the crate 5 m. It transfers 400 J.", 0],
        ["work", 3, "The hand supports the bag upwards. The bag moves sideways, so the upward force does zero work on it.", 0],
      ],
    },
    {
      section: "8.2", title: "Calculating work",
      text: "To lift something, you work against its weight. Mass tells you how much material there is. Weight is the force of gravity on that mass. Multiply kilograms by 9.8 N/kg to find weight near Earth.",
      equation: "Work (J) = force (N) × distance along the force (m)",
      figures: [["lift", 3, "The 5 kg bag weighs 49 N. Both routes raise it 2 m, adding 98 J. A smooth ramp trades a smaller push for a longer path.", 1]],
    },
    {
      section: "8.3", title: "Power",
      text: "Work tells you how much energy was transferred. Power tells you how quickly. One watt (W) means one joule each second.",
      figures: [["stairs", 3, "Both climbers do 1500 J of work. Finishing in half the time takes twice the power.", 2]],
    },
    {
      section: "8.4", title: "Calculating power",
      text: "Find the useful work first. Convert minutes to seconds and kilojoules to joules before dividing. To convert watts to kilowatts, divide by 1000.",
      equation: "Average power (W) = work done (J) ÷ time taken (s)",
      figures: [["crane", 3, "The crane lifts 3920 N through 12 m. The work is 47,040 J. Over 15 s, the average useful power is 3136 W.", 2]],
    },
  ],
};

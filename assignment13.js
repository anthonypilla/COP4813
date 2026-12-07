
const totalRounds = 5;
const pointsPerCorrectAnswer = 100;
const pointsPerIncorrectAnswer = 25;
const pointsPerCorrectRepair = 200;
const pointsPerIncorrectRepair = 50;

const healthPerCorrectAnswer = 5;
const healthLostPerIncorrectAnswer = 10;
const healthLostPerIncorrectRepair = 20;

let currentRound = 0;
let currentStage = 0;
let score = 0;
let successfulRepairs = 0;
let correctDecisions = 0;
let totalDecisions = 0;
let health = 100;
let answered = false;


const repairChallenges = [
    {
        title: "Unexpected System Crashes",
        description:
            "An employee reports that their workstation randomly restarts while working with large spreadsheets. The problem began shortly after a technician upgraded the computer's memory.",
        stages: [
            {
                type: "diagnostic",
                context:
                    "The computer starts normally, but restarts occur more frequently when the employee runs demanding applications. What should you investigate first?",
                choices: [
                    {
                        text: "Review Event Viewer for critical hardware and system errors.",
                        best: true,
                        result:
                            "Event Viewer shows unexpected shutdown events and hardware-related errors occurring shortly before the restarts."
                    },
                    {
                        text: "Check Windows Update history for recent driver problems.",
                        result:
                            "No recent driver updates appear to explain the crashes. The timing of the memory upgrade still needs investigation."
                    },
                    {
                        text: "Inspect the power supply for possible electrical problems.",
                        result:
                            "The power supply appears to be operating normally. There is not enough evidence to identify it as the cause."
                    },
                    {
                        text: "Review Task Manager for unusually high resource usage.",
                        result:
                            "Resource usage increases during demanding tasks, but this alone does not explain the hardware-related errors."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The system logs show hardware-related errors. The customer confirms that the memory upgrade was the only recent hardware change. What should you do next?",
                choices: [
                    {
                        text: "Run a memory diagnostic to check the newly installed modules.",
                        best: true,
                        result:
                            "The memory diagnostic reports hardware errors during testing. This strongly suggests a problem with the newly installed memory or its configuration."
                    },
                    {
                        text: "Run a storage diagnostic to check for drive errors.",
                        result:
                            "The storage diagnostic does not identify a problem that explains the unexpected restarts."
                    },
                    {
                        text: "Review device drivers for compatibility problems.",
                        result:
                            "The installed drivers appear current. The recent memory upgrade remains the strongest lead."
                    },
                    {
                        text: "Monitor processor temperatures during demanding tasks.",
                        result:
                            "Processor temperatures remain within normal operating limits. The memory errors still require investigation."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Memory testing reports errors. You inspect the workstation and discover that one memory module is not fully seated in its slot. What should you do before replacing components?",
                choices: [
                    {
                        text: "Reseat the memory module after safely powering down the computer.",
                        best: true,
                        result:
                            "The module is properly reseated. A follow-up memory test completes without errors, confirming that the installation was the likely cause."
                    },
                    {
                        text: "Update the motherboard firmware before testing again.",
                        result:
                            "A firmware update is not necessary yet. The improperly seated module should be corrected and retested first."
                    },
                    {
                        text: "Replace the motherboard and inspect its memory slots.",
                        result:
                            "Replacing the motherboard is premature. The module installation should be corrected before considering component replacement."
                    },
                    {
                        text: "Remove the recently installed memory and test the original configuration.",
                        result:
                            "This could help isolate the problem, but the visible installation issue should be corrected and tested first."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "The memory module has been reseated, and the memory test now passes. What should you do to complete the repair?",
                choices: [
                    {
                        text: "Run a final memory test and verify stability under normal workloads.",
                        best: true,
                        result:
                            "The system passes its final tests and operates normally under load. The customer confirms that the unexpected restarts have stopped."
                    },
                    {
                        text: "Replace the power supply and monitor system stability afterward.",
                        result:
                            "The system is now stable after correcting the memory installation. Replacing the power supply is unnecessary."
                    },
                    {
                        text: "Reinstall Windows and restore the employee's applications.",
                        result:
                            "The hardware issue has already been corrected. Reinstalling Windows would add unnecessary work and risk data loss."
                    },
                    {
                        text: "Return the computer without performing additional tests.",
                        result:
                            "A repair should always be verified. Without testing, you cannot confirm that the system is stable."
                    }
                ]
            }
        ]
    },
    {
        title: "Intermittent Network Connectivity",
        description:
            "An office employee can access shared folders on the company network but cannot consistently access websites or cloud applications. Other employees report that their connections are working normally.",
        stages: [
            {
                type: "diagnostic",
                context:
                    "The affected computer is connected to the office network. Other workstations have normal internet access. What is your first diagnostic step?",
                choices: [
                    {
                        text: "Inspect the computer's IP configuration using ipconfig.",
                        best: true,
                        result:
                            "The computer has a valid IP address, subnet mask, and default gateway. Its network adapter appears to be communicating with the local network."
                    },
                    {
                        text: "Review the router's configuration and connection status.",
                        result:
                            "The router appears to be operating normally for other employees. The problem may be isolated to this workstation."
                    },
                    {
                        text: "Check the workstation's network adapter driver status.",
                        result:
                            "The adapter driver is installed and functioning. Further network testing is needed to identify the problem."
                    },
                    {
                        text: "Inspect the Ethernet cable and physical network connection.",
                        result:
                            "The cable is securely connected and shows no obvious physical damage. The next step is to examine network configuration."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The computer has a valid IP configuration. You can ping the default gateway successfully. What should you test next?",
                choices: [
                    {
                        text: "Ping a known external IP address to test internet connectivity.",
                        best: true,
                        result:
                            "The external IP address responds successfully. This indicates that the computer can reach the internet at the IP level."
                    },
                    {
                        text: "Test the connection to another workstation on the local network.",
                        result:
                            "The local connection works, but this does not establish whether the computer can reach external internet destinations."
                    },
                    {
                        text: "Inspect the router's external connection and status indicators.",
                        result:
                            "The router reports normal internet connectivity for the office. The affected workstation needs further testing."
                    },
                    {
                        text: "Review the firewall logs for blocked network traffic.",
                        result:
                            "The firewall logs do not show relevant blocked traffic. Testing external connectivity directly would provide better evidence."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The computer can reach an external IP address, but entering website names in a browser fails. What should you investigate?",
                choices: [
                    {
                        text: "Test DNS name resolution using nslookup.",
                        best: true,
                        result:
                            "The DNS lookup fails because the configured DNS server is not responding correctly. The evidence points to a DNS configuration or server issue."
                    },
                    {
                        text: "Test whether the browser can reach websites using their IP addresses.",
                        result:
                            "The connection to external IP addresses works. The failure appears related to translating website names into addresses."
                    },
                    {
                        text: "Inspect the network adapter for packet errors and connection drops.",
                        result:
                            "The adapter does not show significant connection errors. The successful external IP test suggests the physical connection is working."
                    },
                    {
                        text: "Review browser proxy settings for incorrect configuration.",
                        result:
                            "The proxy settings are correct. The failed DNS lookup points toward name resolution instead."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "Testing confirms that the configured DNS server is unavailable or incorrect. What is the best corrective action?",
                choices: [
                    {
                        text: "Apply the organization's approved DNS settings and retest name resolution.",
                        best: true,
                        result:
                            "The correct DNS settings are applied. Website names now resolve successfully, and the employee can access cloud applications."
                    },
                    {
                        text: "Replace the network adapter and verify its connection afterward.",
                        result:
                            "The adapter is already communicating with external IP addresses. Replacing it would not address the DNS configuration."
                    },
                    {
                        text: "Assign a new static IP address and restart the workstation.",
                        result:
                            "Changing the IP address does not directly resolve the DNS problem and could create an address conflict."
                    },
                    {
                        text: "Replace the office router and retest all network connections.",
                        result:
                            "The router is functioning for other employees. The evidence identifies a DNS configuration issue on this workstation."
                    }
                ]
            }
        ]
    },
    {
        title: "Overheating and Performance Problems",
        description:
            "A workstation becomes extremely slow after approximately 20 minutes of use. Applications freeze, and the computer occasionally shuts down. The employee says the problem is worse when running demanding applications.",
        stages: [
            {
                type: "diagnostic",
                context:
                    "The employee reports that the computer slows down during demanding tasks. What should you examine first?",
                choices: [
                    {
                        text: "Open Task Manager and examine CPU, memory, and disk utilization.",
                        best: true,
                        result:
                            "Task Manager shows that CPU usage fluctuates, but the system becomes slower even when CPU utilization is moderate. Further investigation is needed."
                    },
                    {
                        text: "Review Windows Update history for recent system changes.",
                        result:
                            "No recent updates appear to explain the performance problems. The symptoms occurring under load suggest further hardware investigation."
                    },
                    {
                        text: "Inspect available storage space and recent disk activity.",
                        result:
                            "The system has sufficient storage space, and disk activity does not explain the sudden slowdown."
                    },
                    {
                        text: "Check startup applications for unnecessary background processes.",
                        result:
                            "Startup applications are not consuming enough resources to explain the overheating and shutdown symptoms."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Task Manager does not show a consistent resource bottleneck. The computer feels unusually hot, and its fan is louder than normal. What should you investigate?",
                choices: [
                    {
                        text: "Monitor CPU and GPU temperatures under load using a hardware monitoring tool.",
                        best: true,
                        result:
                            "Temperature monitoring shows that the processor temperature rises to an abnormally high level during demanding tasks."
                    },
                    {
                        text: "Review processor utilization and clock speeds during the slowdown.",
                        result:
                            "Processor utilization varies, but the system's clock speed drops as the temperature increases. Thermal problems remain a strong possibility."
                    },
                    {
                        text: "Run a storage benchmark to evaluate drive performance.",
                        result:
                            "Storage performance is within normal limits. The unusually high temperatures still need to be investigated."
                    },
                    {
                        text: "Check Windows power settings for an incorrect power plan.",
                        result:
                            "The power plan is configured normally. The temperature readings are needed to confirm the suspected cooling problem."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Temperature monitoring confirms overheating. You inspect the workstation and find dust around the cooling vents and a cooling fan that is not spinning consistently. What should you do?",
                choices: [
                    {
                        text: "Power down the computer and inspect the fan and cooling system safely.",
                        best: true,
                        result:
                            "The inspection reveals restricted airflow and a failing cooling fan. Both are contributing to the overheating."
                    },
                    {
                        text: "Review the fan control settings in the system firmware.",
                        result:
                            "The fan settings are configured normally. The physical condition of the cooling system still needs attention."
                    },
                    {
                        text: "Run a processor stress test to reproduce the overheating.",
                        result:
                            "The system is already showing signs of overheating. Additional stress could cause unnecessary hardware damage."
                    },
                    {
                        text: "Inspect the processor's thermal monitoring information.",
                        result:
                            "The thermal readings confirm the overheating, but the visible fan and airflow problems need to be addressed."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "You have identified restricted airflow and a failing cooling fan. What is the appropriate repair?",
                choices: [
                    {
                        text: "Clean the cooling system, replace the defective fan, and verify temperatures.",
                        best: true,
                        result:
                            "The cooling system is cleaned, the defective fan is replaced, and temperatures remain within normal operating limits during testing."
                    },
                    {
                        text: "Replace the processor and check temperatures under normal workloads.",
                        result:
                            "The processor is not identified as defective. The cooling system is the source of the overheating."
                    },
                    {
                        text: "Adjust the power plan to reduce processor performance.",
                        result:
                            "Reducing performance may temporarily reduce heat, but it does not correct the defective fan or restricted airflow."
                    },
                    {
                        text: "Continue monitoring temperatures without replacing the fan.",
                        result:
                            "The defective fan remains a problem. Monitoring alone will not restore proper cooling."
                    }
                ]
            }
        ]
    },
    {
        title: "Suspected Malware Infection",
        description:
            "An employee reports unfamiliar browser pop-ups, unexpected website redirects, and unusually high network activity. The symptoms began shortly after opening an unexpected email attachment.",
        stages: [
            {
                type: "diagnostic",
                context:
                    "The workstation may be infected. The employee is still using the computer, and unusual network activity is continuing. What should you do first?",
                choices: [
                    {
                        text: "Follow incident-response procedures to isolate the workstation from the network.",
                        best: true,
                        result:
                            "The workstation is isolated from the network. This helps limit potential communication with malicious systems while the incident is investigated."
                    },
                    {
                        text: "Run a quick antivirus scan while the user continues working.",
                        result:
                            "A scan may identify threats, but leaving the potentially infected workstation connected could allow further suspicious activity."
                    },
                    {
                        text: "Review the email attachment and its sender information.",
                        result:
                            "The email provides useful context, but the continuing network activity makes containment the immediate priority."
                    },
                    {
                        text: "Restart the workstation and check whether the symptoms return.",
                        result:
                            "Restarting may change or remove useful evidence and does not prevent potentially malicious network communication."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The workstation is isolated. You need to gather information about the suspected infection. What is the best next step?",
                choices: [
                    {
                        text: "Document symptoms and review security alerts, processes, and system logs.",
                        best: true,
                        result:
                            "Security alerts identify a suspicious executable that launched shortly after the email attachment was opened. The findings are documented for investigation."
                    },
                    {
                        text: "Review the user's browser history and recently downloaded files.",
                        result:
                            "The browser history provides useful context, but it does not fully explain the suspicious process and network activity."
                    },
                    {
                        text: "Check installed applications for recently added software.",
                        result:
                            "No obvious unwanted applications are found. The security alerts and running processes provide stronger evidence."
                    },
                    {
                        text: "Inspect the workstation's scheduled tasks and startup entries.",
                        result:
                            "The inspection identifies an unfamiliar startup entry, but more investigation is needed to establish its relationship to the suspected infection."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The security investigation identifies a suspicious executable associated with the email attachment. What should you do before attempting removal?",
                choices: [
                    {
                        text: "Preserve relevant evidence and follow approved malware investigation procedures.",
                        best: true,
                        result:
                            "Relevant security information is preserved. The suspicious file is identified for controlled investigation and remediation."
                    },
                    {
                        text: "Submit the suspicious file to the organization's approved analysis service.",
                        result:
                            "Analysis may be useful, but evidence should first be documented and the organization's incident-response procedures followed."
                    },
                    {
                        text: "Remove the suspicious startup entry and restart the workstation.",
                        result:
                            "Removing the entry immediately could change important evidence. The investigation should be completed before remediation."
                    },
                    {
                        text: "Run an additional antivirus scan and record its findings.",
                        result:
                            "A scan can provide useful information, but evidence preservation and the approved investigation process should come first."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "The suspicious file has been identified, relevant evidence has been preserved, and the organization's security team has approved remediation. What should happen next?",
                choices: [
                    {
                        text: "Quarantine the threat, verify the system is clean, and restore service safely.",
                        best: true,
                        result:
                            "The threat is quarantined, security scans complete successfully, and the workstation is returned to service after verification and authorization."
                    },
                    {
                        text: "Remove the suspicious file and reconnect the workstation immediately.",
                        result:
                            "Removing one file does not guarantee that the entire infection has been eliminated. Verification is necessary before reconnecting."
                    },
                    {
                        text: "Restore the workstation from a known-good backup after authorization.",
                        result:
                            "Restoration may be appropriate if the infection cannot be reliably removed, but the approved remediation findings should guide that decision."
                    },
                    {
                        text: "Disable the affected user's account and close the incident.",
                        result:
                            "Account restrictions may be necessary in some incidents, but they do not remove the infection from the workstation."
                    }
                ]
            }
        ]
    },
    {
        title: "Storage Device Failure",
        description:
            "An employee reports long boot times, missing files, and occasional errors when opening documents. The computer contains important business files that have not been backed up recently.",
        stages: [
            {
                type: "diagnostic",
                context:
                    "The employee reports missing files and unusually slow access to documents. What should you investigate first?",
                choices: [
                    {
                        text: "Review Event Viewer for disk errors and inspect the drive's health.",
                        best: true,
                        result:
                            "The system logs contain repeated disk read errors. The drive's reported health also indicates a possible hardware problem."
                    },
                    {
                        text: "Inspect Task Manager for high disk utilization and activity.",
                        result:
                            "Disk utilization is unusually high, but this does not establish whether the drive is physically failing."
                    },
                    {
                        text: "Review the system's available storage space and file system.",
                        result:
                            "The drive has sufficient free space. The missing files and read errors suggest a possible storage hardware problem."
                    },
                    {
                        text: "Check for recent operating system updates and driver changes.",
                        result:
                            "No recent updates explain the disk read errors. Storage health should be investigated further."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Repeated disk read errors are present. What is the most useful next diagnostic action?",
                choices: [
                    {
                        text: "Review the drive's SMART health information using a diagnostic utility.",
                        best: true,
                        result:
                            "SMART information reports worsening drive health and a warning associated with the storage device."
                    },
                    {
                        text: "Run a file system check to identify logical disk errors.",
                        result:
                            "A file system check may identify logical problems, but the existing read errors make hardware health a priority."
                    },
                    {
                        text: "Inspect storage connections and check for loose cables.",
                        result:
                            "The storage connections appear secure. The drive's health warning still needs to be addressed."
                    },
                    {
                        text: "Run a disk performance test to measure read speeds.",
                        result:
                            "The drive performs poorly during testing, but SMART diagnostics provide more useful information about its reported health."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "SMART diagnostics indicate that the drive may be failing. The employee has not backed up important business files. What should you prioritize?",
                choices: [
                    {
                        text: "Follow data-recovery procedures and prioritize preserving important files.",
                        best: true,
                        result:
                            "The technician prioritizes data preservation and successfully protects the available important files before proceeding with replacement."
                    },
                    {
                        text: "Run a full disk scan to locate every damaged sector.",
                        result:
                            "An intensive scan could put additional stress on a failing drive and make data recovery more difficult."
                    },
                    {
                        text: "Attempt to repair the file system before creating a backup.",
                        result:
                            "File system repairs may change data on the drive. Important files should be protected first."
                    },
                    {
                        text: "Create a new partition and move the employee's files.",
                        result:
                            "Creating partitions on a potentially failing drive does not provide reliable data protection."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "Important files have been preserved, and diagnostics confirm that the storage device is failing. What is the appropriate final repair?",
                choices: [
                    {
                        text: "Replace the failing drive, restore the system and data, and verify operation.",
                        best: true,
                        result:
                            "The failing drive is replaced. The operating system and protected files are restored, and the new storage device passes verification."
                    },
                    {
                        text: "Repair the existing drive and continue monitoring its SMART status.",
                        result:
                            "Software repairs cannot reliably correct a physically failing storage device."
                    },
                    {
                        text: "Reinstall Windows on the existing drive and restore the user's files.",
                        result:
                            "Reinstalling Windows on a failing drive risks further data loss and does not correct the hardware problem."
                    },
                    {
                        text: "Replace the motherboard and reconnect the original storage device.",
                        result:
                            "The diagnostic evidence identifies a failing storage device, not a motherboard problem."
                    }
                ]
            }
        ]
    }
];

// HTML elements
const roundDisplay = document.getElementById("roundDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const statusMessage = document.getElementById("statusMessage");

const healthDisplay = document.getElementById("healthDisplay");
const healthFill = document.getElementById("healthFill");
const healthProgress = document.getElementById("healthProgress");

const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");
const resultsScreen = document.getElementById("resultsScreen");

const problemTitle = document.getElementById("problemTitle");
const problemDescription = document.getElementById("problemDescription");
const problemSymptoms = document.getElementById("problemSymptoms");
const answerChoices = document.getElementById("answerChoices");

const feedbackMessage = document.getElementById("feedbackMessage");
const nextButton = document.getElementById("nextButton");

const finalMessage = document.getElementById("finalMessage");
const finalScore = document.getElementById("finalScore");
const correctAnswers = document.getElementById("correctAnswers");
const accuracyDisplay = document.getElementById("accuracyDisplay");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

let answerButtons = [];

// Update computer health display
function updateHealthDisplay() {
    healthDisplay.textContent = `${health}%`;
    healthFill.style.width = `${health}%`;
    healthProgress.setAttribute("aria-valuenow", health);

    healthFill.classList.remove(
        "warning-health",
        "critical-health"
    );

    if (health <= 30) {
        healthFill.classList.add("critical-health");
        healthDisplay.style.color = "#ff4757";
    } else if (health <= 60) {
        healthFill.classList.add("warning-health");
        healthDisplay.style.color = "#f0ad4e";
    } else {
        healthDisplay.style.color = "#35d18a";
    }
}

// Update score and round displays
function updateGameStats() {
    roundDisplay.textContent = `${currentRound + 1} / ${totalRounds}`;
    scoreDisplay.textContent = score;
}

// Start or restart the game
function startGame() {
    currentRound = 0;
    currentStage = 0;
    score = 0;
    successfulRepairs = 0;
    correctDecisions = 0;
    totalDecisions = 0;
    health = 100;
    answered = false;

    updateHealthDisplay();
    updateGameStats();

    statusMessage.textContent =
        "New repair session started. Awaiting technician diagnosis...";

    startScreen.hidden = true;
    resultsScreen.hidden = true;
    questionScreen.hidden = false;

    displayStage();
}

// Display the current diagnostic stage
function displayStage() {
    const challenge = repairChallenges[currentRound];
    const stage = challenge.stages[currentStage];

    answered = false;
    answerButtons = [];

    updateGameStats();

    const stageNumber = currentStage + 1;
    const stageType =
        stage.type === "repair"
            ? "FINAL REPAIR"
            : "DIAGNOSTIC INVESTIGATION";

    problemTitle.textContent =
        `${challenge.title} — Step ${stageNumber} of ${challenge.stages.length}`;

    problemDescription.textContent = challenge.description;

    problemSymptoms.textContent =
        `${stageType}: ${stage.context}`;

    answerChoices.innerHTML = "";
    feedbackMessage.textContent = "";
    feedbackMessage.className = "";

    nextButton.hidden = true;

        // Randomize answer choices for this stage
    const shuffledChoices = [...stage.choices];
    
    for (let i = shuffledChoices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
    
        [shuffledChoices[i], shuffledChoices[j]] =
            [shuffledChoices[j], shuffledChoices[i]];
    }
    
    // Display randomized answer choices
    shuffledChoices.forEach((choice, index) => {
        const button = document.createElement("button");
    
        button.type = "button";
        button.className = "answer-choice";
        button.textContent = choice.text;
    
        button.addEventListener("click", () => {
            checkAnswer(index);
        });
    
        answerChoices.appendChild(button);
        answerButtons.push(button);
    });

    statusMessage.textContent =
        `Investigation in progress: Step ${stageNumber} of ${challenge.stages.length}.`;
}

// Process the player's decision
function checkAnswer(selectedAnswer) {
    if (answered) {
        return;
    }

    answered = true;
    totalDecisions++;

    const challenge = repairChallenges[currentRound];
    const stage = challenge.stages[currentStage];
    const selectedChoice = stage.choices.find(
    choice => choice.text === answerButtons[selectedAnswer].textContent
);

    const isCorrect = selectedChoice.best === true;
    const isFinalRepair = stage.type === "repair";

    if (isCorrect) {
        correctDecisions++;

        if (isFinalRepair) {
            score += pointsPerCorrectAnswer + pointsPerCorrectRepair;
            successfulRepairs++;
            health = Math.min(100, health + healthPerCorrectAnswer);

            feedbackMessage.textContent =
                `REPAIR SUCCESSFUL! +${pointsPerCorrectAnswer + pointsPerCorrectRepair} points. ` +
                `Computer health restored by ${healthPerCorrectAnswer}%. ` +
                selectedChoice.result;

            statusMessage.textContent =
                "Repair successful. System verification completed.";

        } else {
            score += pointsPerCorrectAnswer;
            health = Math.min(100, health + healthPerCorrectAnswer);

            feedbackMessage.textContent =
                `GOOD DIAGNOSTIC DECISION! +${pointsPerCorrectAnswer} points. ` +
                `Computer health restored by ${healthPerCorrectAnswer}%. ` +
                selectedChoice.result;

            statusMessage.textContent =
                "Diagnostic action completed. Review the findings and continue.";
        }

        feedbackMessage.className = "correct-feedback";
        answerButtons[selectedAnswer].classList.add("correct-answer");

    } else {
        if (isFinalRepair) {
            score -= pointsPerIncorrectAnswer + pointsPerIncorrectRepair;
            health = Math.max(0, health - healthLostPerIncorrectRepair);

            feedbackMessage.textContent =
                `REPAIR FAILED! -${pointsPerIncorrectAnswer + pointsPerIncorrectRepair} points. ` +
                `Computer health decreased by ${healthLostPerIncorrectRepair}%. ` +
                `The recommended repair was: ${stage.choices.find(choice => choice.best).text} ` +
                selectedChoice.result;

            statusMessage.textContent =
                "Incorrect repair. System health critically affected.";

        } else {
            score -= pointsPerIncorrectAnswer;
            health = Math.max(0, health - healthLostPerIncorrectAnswer);

            feedbackMessage.textContent =
                `POOR DIAGNOSTIC DECISION! -${pointsPerIncorrectAnswer} points. ` +
                `Computer health decreased by ${healthLostPerIncorrectAnswer}%. ` +
                `The better next step was: ${stage.choices.find(choice => choice.best).text} ` +
                selectedChoice.result;

            statusMessage.textContent =
                "Diagnostic decision was not appropriate. Review the findings.";
        }

        feedbackMessage.className = "incorrect-feedback";
        answerButtons[selectedAnswer].classList.add("incorrect-answer");

        const correctIndex = answerButtons.findIndex(button =>
        stage.choices.find(choice =>
            choice.text === button.textContent && choice.best
        )
        );
        answerButtons[correctIndex].classList.add("correct-answer");
    }

    answerButtons.forEach(button => {
        button.disabled = true;
    });

    updateHealthDisplay();
    scoreDisplay.textContent = score;

    // End the game if computer health reaches zero
    if (health <= 0) {
        displayResults(true);
        return;
    }

    if (
        currentRound === totalRounds - 1 &&
        currentStage === challenge.stages.length - 1
    ) {
        nextButton.textContent = "View Final Results";
    } else if (isFinalRepair) {
        nextButton.textContent = "Next Case";
    } else {
        nextButton.textContent = "Next Diagnostic Step";
    }

    nextButton.hidden = false;
}

// Move to the next diagnostic step or case
function nextChallenge() {
    if (!answered) {
        return;
    }

    const challenge = repairChallenges[currentRound];

    if (currentStage < challenge.stages.length - 1) {
        currentStage++;
        displayStage();
        return;
    }

    if (currentRound < totalRounds - 1) {
        currentRound++;
        currentStage = 0;
        displayStage();
        return;
    }

    displayResults(false);
}

// Display final results
function displayResults(gameOver) {
    questionScreen.hidden = true;
    resultsScreen.hidden = false;

    const accuracy =
        totalDecisions === 0
            ? 0
            : Math.round((correctDecisions / totalDecisions) * 100);

    finalScore.textContent = score;
    correctAnswers.textContent = `${successfulRepairs} / ${totalRounds}`;
    accuracyDisplay.textContent = `${accuracy}%`;

    if (gameOver) {
        finalMessage.textContent =
            "COMPUTER FAILURE! The workstation's health reached zero. " +
            "Your troubleshooting decisions caused too much damage. " +
            "Review the diagnostic process and try again.";

        statusMessage.textContent =
            "CRITICAL FAILURE: Repair session terminated.";

    } else if (successfulRepairs === totalRounds) {
        finalMessage.textContent =
            "EXCELLENT WORK! You successfully diagnosed and repaired all five computers. " +
            "Your troubleshooting skills saved the repair shop.";

        statusMessage.textContent =
            "All five repair cases completed successfully.";

    } else {
        finalMessage.textContent =
            "Repair session completed. Some cases were not successfully repaired. " +
            "Review your decisions and continue improving your troubleshooting skills.";

        statusMessage.textContent =
            "Repair session completed with some unsuccessful repairs.";
    }

    updateHealthDisplay();
}

// Button event listeners
startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextChallenge);
restartButton.addEventListener("click", startGame);

// Initial display
updateHealthDisplay();
updateGameStats();

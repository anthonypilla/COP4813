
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
                        text: "Examine Windows Event Viewer for critical errors.",
                        best: true,
                        result:
                            "Event Viewer shows unexpected shutdown events and hardware-related errors occurring shortly before the restarts."
                    },
                    {
                        text: "Immediately reinstall Windows.",
                        result:
                            "Reinstalling Windows does not address the possibility of a hardware problem. You have not gathered enough evidence to justify this action."
                    },
                    {
                        text: "Replace the computer's power supply.",
                        result:
                            "A failing power supply can cause restarts, but there is not enough evidence to identify it as the cause."
                    },
                    {
                        text: "Delete temporary files and clear the browser cache.",
                        result:
                            "Cleaning temporary files is unlikely to resolve unexpected system restarts associated with a recent hardware upgrade."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The system logs show hardware-related errors. The customer confirms that the memory upgrade was the only recent hardware change. What should you do next?",
                choices: [
                    {
                        text: "Run Windows Memory Diagnostic or an equivalent memory test.",
                        best: true,
                        result:
                            "The memory diagnostic reports hardware errors during testing. This strongly suggests a problem with the newly installed memory or its configuration."
                    },
                    {
                        text: "Run Disk Cleanup.",
                        result:
                            "Disk Cleanup removes unnecessary files but does not test installed memory."
                    },
                    {
                        text: "Update the desktop wallpaper and display settings.",
                        result:
                            "Display settings are unrelated to the hardware errors recorded in the system logs."
                    },
                    {
                        text: "Disable the Windows Firewall.",
                        result:
                            "The firewall does not explain the memory-related errors or unexpected restarts."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Memory testing reports errors. You inspect the workstation and discover that one memory module is not fully seated in its slot. What should you do before replacing components?",
                choices: [
                    {
                        text: "Power down the computer, disconnect it from power, and reseat the memory module.",
                        best: true,
                        result:
                            "The module is properly reseated. A follow-up memory test completes without errors, confirming that the installation was the likely cause."
                    },
                    {
                        text: "Remove the CPU and reinstall it.",
                        result:
                            "There is no evidence of a CPU installation problem. Removing it introduces unnecessary risk."
                    },
                    {
                        text: "Format the operating system drive.",
                        result:
                            "Formatting the drive would erase data and would not correct an improperly seated memory module."
                    },
                    {
                        text: "Replace the motherboard immediately.",
                        result:
                            "Replacing the motherboard is premature. The memory module installation should be corrected and retested first."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "The memory module has been reseated, and the memory test now passes. What should you do to complete the repair?",
                choices: [
                    {
                        text: "Run a final memory test and a system stability test under normal workloads.",
                        best: true,
                        result:
                            "The system passes its final tests and operates normally under load. The customer confirms that the unexpected restarts have stopped."
                    },
                    {
                        text: "Replace the power supply anyway.",
                        result:
                            "The system is now stable after correcting the memory installation. Replacing the power supply is unnecessary."
                    },
                    {
                        text: "Reinstall Windows to prevent future crashes.",
                        result:
                            "The hardware issue has already been corrected. Reinstalling Windows would add unnecessary work and risk data loss."
                    },
                    {
                        text: "Close the ticket without testing the computer.",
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
                        text: "Replace the office router.",
                        result:
                            "Other employees have working connections, making a general router failure less likely."
                    },
                    {
                        text: "Reinstall every application on the computer.",
                        result:
                            "The problem affects network access, not just one application. Reinstalling software is premature."
                    },
                    {
                        text: "Disable all network security settings.",
                        result:
                            "Disabling security settings is not an appropriate first diagnostic step and could expose the workstation."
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
                        text: "Replace the network adapter.",
                        result:
                            "The adapter is communicating with the local network and reaching the external IP address. Replacement is not justified."
                    },
                    {
                        text: "Change the computer's hostname.",
                        result:
                            "The hostname does not explain why websites fail to resolve."
                    },
                    {
                        text: "Reset the computer to factory settings.",
                        result:
                            "A factory reset is excessive before identifying the actual network issue."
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
                        text: "Replace the Ethernet cable.",
                        result:
                            "The successful external IP test indicates that the network connection is functioning. A cable replacement is not the best next step."
                    },
                    {
                        text: "Increase the computer's RAM.",
                        result:
                            "Memory capacity does not explain the failure to resolve website names."
                    },
                    {
                        text: "Disable the computer's antivirus software permanently.",
                        result:
                            "There is no evidence that antivirus software is responsible for the DNS failure. Permanently disabling protection is unsafe."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "Testing confirms that the configured DNS server is unavailable or incorrect. What is the best corrective action?",
                choices: [
                    {
                        text: "Correct the DNS server configuration using the organization's approved DNS settings, then test name resolution again.",
                        best: true,
                        result:
                            "The correct DNS settings are applied. Website names now resolve successfully, and the employee can access cloud applications."
                    },
                    {
                        text: "Replace the office router without further testing.",
                        result:
                            "The evidence identifies a DNS configuration issue on the affected workstation. Replacing shared network equipment is unnecessary."
                    },
                    {
                        text: "Assign a random static IP address.",
                        result:
                            "Changing the IP address does not directly resolve the DNS problem and could create an address conflict."
                    },
                    {
                        text: "Disable the firewall and leave it disabled.",
                        result:
                            "Disabling the firewall does not correct the DNS configuration and would weaken workstation security."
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
                        text: "Immediately replace the processor.",
                        result:
                            "There is not enough evidence to conclude that the processor is defective."
                    },
                    {
                        text: "Delete the employee's documents.",
                        result:
                            "Deleting documents is not an appropriate way to diagnose performance problems."
                    },
                    {
                        text: "Disable Windows updates permanently.",
                        result:
                            "There is no evidence that Windows Update is responsible for the symptoms."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Task Manager does not show a consistent resource bottleneck. The computer feels unusually hot, and its fan is louder than normal. What should you investigate?",
                choices: [
                    {
                        text: "Monitor CPU and GPU temperatures under load using an appropriate hardware monitoring tool.",
                        best: true,
                        result:
                            "Temperature monitoring shows that the processor temperature rises to an abnormally high level during demanding tasks."
                    },
                    {
                        text: "Run a full disk format.",
                        result:
                            "Formatting the drive will not address excessive processor temperatures."
                    },
                    {
                        text: "Change the screen resolution.",
                        result:
                            "Display resolution is not a useful diagnostic test for the overheating symptoms."
                    },
                    {
                        text: "Install additional memory immediately.",
                        result:
                            "There is no evidence that insufficient memory is causing the temperature increase."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Temperature monitoring confirms overheating. You inspect the workstation and find dust around the cooling vents and a cooling fan that is not spinning consistently. What should you do?",
                choices: [
                    {
                        text: "Power down the computer, disconnect power, and inspect the cooling system for dust and fan problems.",
                        best: true,
                        result:
                            "The inspection reveals restricted airflow and a failing cooling fan. Both are contributing to the overheating."
                    },
                    {
                        text: "Increase the processor's clock speed.",
                        result:
                            "Increasing processor speed can generate additional heat and make the problem worse."
                    },
                    {
                        text: "Disable the temperature monitoring software.",
                        result:
                            "Hiding temperature warnings does not fix the underlying cooling problem."
                    },
                    {
                        text: "Replace the monitor.",
                        result:
                            "The monitor is unrelated to the workstation's overheating."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "You have identified restricted airflow and a failing cooling fan. What is the appropriate repair?",
                choices: [
                    {
                        text: "Clean the cooling system safely, replace the defective fan, and verify temperatures under load.",
                        best: true,
                        result:
                            "The cooling system is cleaned, the defective fan is replaced, and temperatures remain within normal operating limits during testing."
                    },
                    {
                        text: "Continue using the computer and monitor the problem.",
                        result:
                            "Continued operation while overheating can cause hardware damage. The cooling problem needs to be corrected."
                    },
                    {
                        text: "Disable automatic thermal protection.",
                        result:
                            "Thermal protection helps prevent hardware damage. Disabling it is unsafe."
                    },
                    {
                        text: "Reinstall the operating system.",
                        result:
                            "An operating system reinstall will not repair the cooling fan or restore restricted airflow."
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
                        text: "Follow incident-response procedures to isolate the affected workstation from the network while preserving evidence.",
                        best: true,
                        result:
                            "The workstation is isolated from the network. This helps limit potential communication with malicious systems while the incident is investigated."
                    },
                    {
                        text: "Immediately delete every suspicious file.",
                        result:
                            "Deleting files before documenting and investigating the incident could destroy useful evidence."
                    },
                    {
                        text: "Forward the suspicious attachment to coworkers for testing.",
                        result:
                            "Sharing a potentially malicious attachment could spread the infection to additional systems."
                    },
                    {
                        text: "Ignore the warnings and continue working.",
                        result:
                            "Continuing normal use could allow the suspected infection to spread or cause further damage."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The workstation is isolated. You need to gather information about the suspected infection. What is the best next step?",
                choices: [
                    {
                        text: "Document the symptoms and review security alerts, suspicious processes, and relevant system logs.",
                        best: true,
                        result:
                            "Security alerts identify a suspicious executable that launched shortly after the email attachment was opened. The findings are documented for investigation."
                    },
                    {
                        text: "Delete the user's email account.",
                        result:
                            "Deleting the account does not establish what happened and could destroy useful information."
                    },
                    {
                        text: "Connect the workstation to another network to see if the symptoms continue.",
                        result:
                            "Reconnecting a potentially infected system could expose another network to the threat."
                    },
                    {
                        text: "Disable all system logging.",
                        result:
                            "System logs are important sources of evidence during an investigation. Disabling them is counterproductive."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "The security investigation identifies a suspicious executable associated with the email attachment. What should you do before attempting removal?",
                choices: [
                    {
                        text: "Preserve relevant evidence and follow the organization's approved malware analysis and containment procedures.",
                        best: true,
                        result:
                            "Relevant security information is preserved. The suspicious file is identified for controlled investigation and remediation."
                    },
                    {
                        text: "Run the suspicious executable in order to see what it does.",
                        result:
                            "Executing suspected malware on a normal workstation could cause additional damage or spread the infection."
                    },
                    {
                        text: "Upload company documents to a public malware-analysis website.",
                        result:
                            "Uploading company documents could expose confidential business information. Use approved security procedures."
                    },
                    {
                        text: "Disable antivirus protection before scanning.",
                        result:
                            "Disabling protection would make the investigation less safe and is not necessary."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "The suspicious file has been identified, relevant evidence has been preserved, and the organization's security team has approved remediation. What should happen next?",
                choices: [
                    {
                        text: "Use approved security tools to quarantine or remove the threat, verify the system is clean, and restore service according to incident-response procedures.",
                        best: true,
                        result:
                            "The threat is quarantined, security scans complete successfully, and the workstation is returned to service after verification and authorization."
                    },
                    {
                        text: "Reconnect the computer immediately without scanning it.",
                        result:
                            "The system must be verified as clean before being returned to the network."
                    },
                    {
                        text: "Delete all system logs and close the incident.",
                        result:
                            "Deleting logs destroys valuable records and does not verify that the infection has been removed."
                    },
                    {
                        text: "Disable antivirus protection permanently.",
                        result:
                            "Removing security protection would leave the workstation vulnerable to future threats."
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
                        text: "Review disk-related errors in Event Viewer and inspect the drive's reported health.",
                        best: true,
                        result:
                            "The system logs contain repeated disk read errors. The drive's reported health also indicates a possible hardware problem."
                    },
                    {
                        text: "Immediately reinstall Windows.",
                        result:
                            "Reinstalling Windows could overwrite data and does not address a potentially failing storage device."
                    },
                    {
                        text: "Replace the computer's graphics card.",
                        result:
                            "The symptoms point toward storage problems, not a graphics card failure."
                    },
                    {
                        text: "Delete large personal documents.",
                        result:
                            "Deleting files does not diagnose the reported read errors and could remove important business data."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "Repeated disk read errors are present. What is the most useful next diagnostic action?",
                choices: [
                    {
                        text: "Review the drive's SMART health information using an appropriate diagnostic utility.",
                        best: true,
                        result:
                            "SMART information reports worsening drive health and a warning associated with the storage device."
                    },
                    {
                        text: "Run a graphics benchmark.",
                        result:
                            "A graphics benchmark does not test storage device health."
                    },
                    {
                        text: "Change the monitor's refresh rate.",
                        result:
                            "The display settings are unrelated to the disk errors."
                    },
                    {
                        text: "Disable the computer's network adapter.",
                        result:
                            "The network adapter is unrelated to the storage warnings."
                    }
                ]
            },
            {
                type: "diagnostic",
                context:
                    "SMART diagnostics indicate that the drive may be failing. The employee has not backed up important business files. What should you prioritize?",
                choices: [
                    {
                        text: "Follow the organization's data-recovery procedures and prioritize preserving or recovering important files using an appropriate method.",
                        best: true,
                        result:
                            "The technician prioritizes data preservation and successfully protects the available important files before proceeding with replacement."
                    },
                    {
                        text: "Run repeated intensive disk benchmarks.",
                        result:
                            "Additional stress on a failing drive could make data recovery more difficult."
                    },
                    {
                        text: "Format the drive to clear the errors.",
                        result:
                            "Formatting destroys data and does not repair a physically failing drive."
                    },
                    {
                        text: "Continue using the drive until it stops working.",
                        result:
                            "Waiting could result in permanent data loss. The warning signs should be taken seriously."
                    }
                ]
            },
            {
                type: "repair",
                context:
                    "Important files have been preserved, and diagnostics confirm that the storage device is failing. What is the appropriate final repair?",
                choices: [
                    {
                        text: "Replace the failing drive, install or restore the operating system, restore verified data, and test the replacement.",
                        best: true,
                        result:
                            "The failing drive is replaced. The operating system and protected files are restored, and the new storage device passes verification."
                    },
                    {
                        text: "Keep the failing drive installed and clear its SMART warning.",
                        result:
                            "Clearing or ignoring a warning does not repair the storage hardware."
                    },
                    {
                        text: "Replace the computer's RAM.",
                        result:
                            "The diagnostic evidence identifies a failing storage device, not a memory problem."
                    },
                    {
                        text: "Delete the employee's important files and close the ticket.",
                        result:
                            "The objective is to protect and restore business data, not discard it."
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

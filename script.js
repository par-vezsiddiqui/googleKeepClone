/* =========================================================
   KEEP NOTES APPLICATION
   Vanilla JavaScript + LocalStorage
   ========================================================= */


/* =========================================================
   1. APPLICATION CONFIGURATION
   ========================================================= */

/*
 * Key used to save notes inside the browser's LocalStorage.
 */
const STORAGE_KEY = "keep-notes:vanilla";


/* =========================================================
   2. NOTE COLORS
   ========================================================= */

/*
 * Available background colors for notes.
 */
const colors = [
    {
        id: "white",
        hex: "#ffffff"
    },
    {
        id: "red",
        hex: "#f28b82"
    },
    {
        id: "orange",
        hex: "#fbbc04"
    },
    {
        id: "yellow",
        hex: "#fff475"
    },
    {
        id: "green",
        hex: "#ccff90"
    },
    {
        id: "teal",
        hex: "#a7ffeb"
    },
    {
        id: "blue",
        hex: "#cbf0f8"
    },
    {
        id: "purple",
        hex: "#d7aefb"
    }
];


/* =========================================================
   3. SVG ICONS
   ========================================================= */

/*
 * All application icons are stored in one object.
 *
 * Instead of writing the same SVG multiple times,
 * we can simply use:
 *
 * icons.search
 * icons.edit
 * icons.trash
 * etc.
 */

const icons = {

    /* Menu Icon */
    menu: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M3 6h18M3 12h18M3 18h18"/>
        </svg>
    `,


    /* Search Icon */
    search: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
            />

            <path d="m16 16 5 5"/>
        </svg>
    `,


    /* Refresh Icon */
    refresh: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    M20 11
                    a8 8 0 0 0-14.9-3.8
                    L3 10
                    m0 0V5
                    m0 5h5
                    M4 13
                    a8 8 0 0 0 14.9 3.8
                    L21 14
                    m0 0v5
                    m0-5h-5
                "
            />
        </svg>
    `,


    /* Settings Icon */
    settings: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    M12 8.3
                    a3.7 3.7 0 1 0 0 7.4
                    a3.7 3.7 0 0 0 0-7.4Z
                "
            />

            <path
                d="
                    m19.4 15
                    .1.1
                    a1.8 1.8 0 0 1-2.5 2.5
                    l-.1-.1
                    a1.8 1.8 0 0 0-3.1 1.3
                    v.2
                    a1.8 1.8 0 0 1-3.6 0
                    v-.2
                    a1.8 1.8 0 0 0-3.1-1.3
                    l-.1.1
                    a1.8 1.8 0 0 1-2.5-2.5
                    l.1-.1
                    a1.8 1.8 0 0 0-1.3-3.1
                    h-.2
                    a1.8 1.8 0 0 1 0-3.6
                    h.2
                    a1.8 1.8 0 0 0 1.3-3.1
                    l-.1-.1
                    A1.8 1.8 0 0 1 7 2.6
                    l.1.1
                    a1.8 1.8 0 0 0 3.1-1.3
                    v-.2
                    a1.8 1.8 0 0 1 3.6 0
                    v.2
                    a1.8 1.8 0 0 0 3.1 1.3
                    l.1-.1
                    a1.8 1.8 0 0 1 2.5 2.5
                    l-.1.1
                    a1.8 1.8 0 0 0 1.3 3.1
                    h.2
                    a1.8 1.8 0 0 1 0 3.6
                    h-.2
                    a1.8 1.8 0 0 0-1.3 3.1Z
                "
            />
        </svg>
    `,


    /* Grid Icon */
    grid: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <rect x="4" y="4" width="6" height="6" rx="1"/>
            <rect x="14" y="4" width="6" height="6" rx="1"/>
            <rect x="4" y="14" width="6" height="6" rx="1"/>
            <rect x="14" y="14" width="6" height="6" rx="1"/>
        </svg>
    `,


    /* Light Bulb Icon */
    bulb: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    M9 18h6
                    M10 21h4
                    M8.5 14.8
                    A6.5 6.5 0 1 1 15.5 14.8
                    c-.8.7-1.2 1.5-1.3 2.2
                    h-4.4
                    c-.1-.7-.5-1.5-1.3-2.2Z
                "
            />
        </svg>
    `,


    /* Pin Icon */
    pin: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    m15 4
                    5 5
                    -2.2 1.1
                    -3 3
                    .1 4.3
                    -2 2
                    -3.2-4.2
                    -3.4-3.4
                    L10 9.4
                    l1-2.2
                    L15 4
                    Z
                    M11 13
                    l-6 6
                "
            />
        </svg>
    `,


    /* Archive Icon */
    archive: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path d="M4 8h16v11H4z"/>
            <path d="M3 4h18v4H3z"/>
            <path d="M9 12h6"/>
        </svg>
    `,


    /* Trash Icon */
    trash: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    M4 7h16
                    M10 11v6
                    M14 11v6
                    M6 7l1 13h10l1-13
                    M9 7V4h6v3
                "
            />
        </svg>
    `,


    /* Edit Icon */
    edit: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <path
                d="
                    m4 16.5
                    -.8 4.3
                    4.3-.8
                    L19 8.5
                    15.5 5
                    4 16.5
                    Z
                    M14 6.5
                    l3.5 3.5
                "
            />
        </svg>
    `,


    /* Copy Icon */
    copy: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <rect
                x="8"
                y="8"
                width="11"
                height="12"
                rx="2"
            />

            <path
                d="
                    M16 8V6
                    a2 2 0 0 0-2-2
                    H6
                    a2 2 0 0 0-2 2
                    v10
                    a2 2 0 0 0 2 2
                    h2
                "
            />
        </svg>
    `,


    /* More Options Icon */
    more: `
        <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <circle cx="5" cy="12" r="1"/>
            <circle cx="12" cy="12" r="1"/>
            <circle cx="19" cy="12" r="1"/>
        </svg>
    `
};


/* =========================================================
   4. APPLICATION STATE
   ========================================================= */

/*
 * Load notes when the application starts.
 */
let notes = loadNotes();


/*
 * Current page/view.
 *
 * Possible values:
 * - notes
 * - pinned
 * - archive
 * - trash
 */
let activeView = "notes";


/*
 * Current search text.
 */
let searchText = "";


/* =========================================================
   5. DOM ELEMENT REFERENCES
   ========================================================= */

/*
 * Getting important HTML elements once
 * makes the rest of the JavaScript easier to read.
 */

const notesGrid = document.querySelector("#notesGrid");

const quickAdd = document.querySelector("#quickAdd");

const composerFields =
    document.querySelector("#composerFields");

const newTitle =
    document.querySelector("#newTitle");

const newDescription =
    document.querySelector("#newDescription");

const toast =
    document.querySelector("#toast");


/* =========================================================
   6. LOAD APPLICATION ICONS
   ========================================================= */

/*
 * Find every HTML element containing:
 *
 * data-icon="search"
 * data-icon="edit"
 * data-icon="trash"
 *
 * and replace it with the corresponding SVG.
 */

document
    .querySelectorAll("[data-icon]")
    .forEach((element) => {

        const iconName = element.dataset.icon;

        element.innerHTML = icons[iconName] || "";
    });


/* =========================================================
   7. UTILITY FUNCTIONS
   ========================================================= */


/*
 * Generate a unique ID for every note.
 */
function createId() {

    return (
        Date.now().toString(36) +
        Math.random().toString(36).slice(2, 7)
    );
}


/*
 * Get the current date and time.
 */
function currentTime() {

    return new Date().toISOString();
}


/*
 * Save all notes into LocalStorage.
 */
function saveNotes() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notes)
    );
}


/*
 * Load notes from LocalStorage.
 */
function loadNotes() {

    const saved =
        localStorage.getItem(STORAGE_KEY);


    /* If saved notes exist */
    if (saved) {

        try {

            return JSON.parse(saved);

        } catch (error) {

            /*
             * If LocalStorage contains invalid JSON,
             * start with the default notes.
             */
        }
    }


    /* Default notes */
    const time = currentTime();

    return [

        {
            id: "welcome",

            title: "Welcome to Keep Notes",

            description:
                "Create a note, pin the important ones, and find everything quickly with search.",

            color: "white",

            createdAt: time,

            updatedAt: time,

            pinned: true
        },

        {
            id: "list",

            title: "Things to remember",

            description:
                "Pick up groceries\nCall Mom\nPlan weekend study time",

            color: "yellow",

            createdAt: time,

            updatedAt: time,

            pinned: false
        }
    ];
}


/* =========================================================
   8. TOAST MESSAGE
   ========================================================= */

/*
 * Display a small notification at the bottom
 * of the screen.
 */
function showToast(message) {

    toast.textContent = message;

    toast.classList.remove("hidden");


    /*
     * Clear the previous timer so multiple
     * toast messages do not conflict.
     */
    clearTimeout(showToast.timer);


    /*
     * Hide toast after 2.4 seconds.
     */
    showToast.timer = setTimeout(() => {

        toast.classList.add("hidden");

    }, 2400);
}


/* =========================================================
   9. COLOR HELPER
   ========================================================= */

/*
 * Convert a color ID into its HEX value.
 *
 * Example:
 *
 * colorValue("yellow")
 *
 * returns:
 *
 * #fff475
 */
function colorValue(id) {

    const color =
        colors.find((color) => color.id === id);


    return color
        ? color.hex
        : colors[0].hex;
}


/* =========================================================
   10. DATE FORMATTER
   ========================================================= */

/*
 * Format the note date.
 *
 * If edited today:
 * "Edited 2:30 PM"
 *
 * Otherwise:
 * "Edited Aug 20"
 */
function formatDate(value) {

    const date = new Date(value);

    const today = new Date();


    /* Check if the date is today */
    if (
        date.toDateString() ===
        today.toDateString()
    ) {

        return `Edited ${
            date.toLocaleTimeString(
                [],
                {
                    hour: "numeric",
                    minute: "2-digit"
                }
            )
        }`;
    }


    /* Format older dates */
    return `Edited ${
        date.toLocaleDateString(
            [],
            {
                month: "short",
                day: "numeric"
            }
        )
    }`;
}


/* =========================================================
   11. COLOR PICKER
   ========================================================= */

/*
 * Create the color selection buttons.
 */
function renderColorPicker(
    container,
    selected,
    onChange
) {

    /* Clear existing buttons */
    container.innerHTML = "";


    /* Create one button for each color */
    colors.forEach((color) => {

        const button =
            document.createElement("button");


        /* Basic button settings */
        button.type = "button";

        button.className =
            `color-dot ${
                selected === color.id
                    ? "selected"
                    : ""
            }`;


        /* Apply background color */
        button.style.background = color.hex;


        /* Accessibility */
        button.setAttribute(
            "aria-label",
            `Choose ${color.id}`
        );


        /* Handle color selection */
        button.addEventListener(
            "click",
            () => {

                onChange(color.id);
            }
        );


        /* Add button to the page */
        container.appendChild(button);
    });
}


/* =========================================================
   12. RENDER NOTES
   ========================================================= */

/*
 * Display notes based on:
 *
 * 1. Current view
 * 2. Search text
 * 3. Pinned status
 */
function renderNotes() {

    /* -----------------------------------------
       STEP 1: Filter notes by current view
       ----------------------------------------- */

    const filtered =
        notes

            /* Show only pinned notes if required */
            .filter(
                (note) =>
                    activeView !== "pinned" ||
                    note.pinned
            )


            /* Apply search filter */
            .filter(
                (note) => {

                    if (!searchText) {
                        return true;
                    }


                    const content =
                        `${note.title} ${note.description}`
                            .toLowerCase();


                    return content.includes(
                        searchText.toLowerCase()
                    );
                }
            )


            /* Pinned notes appear first */
            .sort(
                (a, b) =>
                    Number(b.pinned) -
                    Number(a.pinned)
            );


    /* -----------------------------------------
       STEP 2: Update Section Label
       ----------------------------------------- */

    document.querySelector(
        "#sectionLabel"
    ).textContent =
        activeView === "pinned"
            ? "PINNED"
            : "NOTES";


    /* -----------------------------------------
       STEP 3: Clear Previous Notes
       ----------------------------------------- */

    notesGrid.innerHTML = "";


    /* -----------------------------------------
       STEP 4: Reset Empty State
       ----------------------------------------- */

    document
        .querySelector("#emptyView")
        .classList.add("hidden");

    document
        .querySelector("#notesView")
        .classList.remove("hidden");


    /* -----------------------------------------
       STEP 5: Show Empty State
       ----------------------------------------- */

    if (
        activeView === "archive" ||
        activeView === "trash" ||
        filtered.length === 0
    ) {

        document
            .querySelector("#notesView")
            .classList.add("hidden");


        const empty =
            document.querySelector("#emptyView");


        empty.classList.remove("hidden");


        /* Choose correct empty-state icon */
        const emptyIcon =
            activeView === "trash"
                ? icons.trash
                : icons.bulb;


        /* Choose correct heading */
        let heading;


        if (activeView === "trash") {

            heading = "No notes in Trash";

        } else if (activeView === "archive") {

            heading = "Your archive is empty";

        } else if (searchText) {

            heading = "No matching notes";

        } else {

            heading = "Notes you add appear here";
        }


        /* Choose correct message */
        const message =
            searchText
                ? "Try a different search."
                : 'Click "Take a note..." to get started.';


        /* Create empty state */
        empty.innerHTML = `
            <div class="empty-icon">
                ${emptyIcon}
            </div>

            <h2>
                ${heading}
            </h2>

            <p>
                ${message}
            </p>
        `;


        return;
    }


    /* -----------------------------------------
       STEP 6: Create Note Cards
       ----------------------------------------- */

    filtered.forEach((note) => {

        const card =
            createNoteCard(note);


        notesGrid.appendChild(card);
    });
}


/* =========================================================
   13. CREATE NOTE CARD
   ========================================================= */

/*
 * Create the HTML structure for one note.
 */
function createNoteCard(note) {

    /* Create article element */
    const card =
        document.createElement("article");


    /* Add CSS class */
    card.className =
        "keep-note-card";


    /* Apply note background color */
    card.style.backgroundColor =
        colorValue(note.color);


    /* Create card HTML */
    card.innerHTML = `

        <div class="note-card-content">

            <div class="note-card-heading">

                <h3></h3>

                <span>
                    ${
                        note.pinned
                            ? icons.pin
                            : ""
                    }
                </span>

            </div>


            <p class="note-card-text"></p>


            <small class="note-date"></small>

        </div>


        <div class="keep-note-actions">

            <button
                data-action="pin"
                title="Pin note"
            >
                ${icons.pin}
            </button>


            <button
                data-action="edit"
                title="Edit note"
            >
                ${icons.edit}
            </button>


            <button
                data-action="copy"
                title="Copy note"
            >
                ${icons.copy}
            </button>


            <button
                data-action="delete"
                title="Delete note"
            >
                ${icons.trash}
            </button>


            <button
                data-action="more"
                title="More"
            >
                ${icons.more}
            </button>

        </div>
    `;


    /* -----------------------------------------
       Add Note Information
       ----------------------------------------- */

    card.querySelector("h3").textContent =
        note.title;


    card.querySelector(
        ".note-card-text"
    ).textContent =
        note.description;


    /* -----------------------------------------
       Add Date
       ----------------------------------------- */

    const dateText =
        note.updatedAt !== note.createdAt

            ? formatDate(note.updatedAt)

            : `Created ${
                new Date(
                    note.createdAt
                ).toLocaleDateString(
                    [],
                    {
                        month: "short",
                        day: "numeric"
                    }
                )
            }`;


    card.querySelector(
        ".note-date"
    ).textContent = dateText;


    /* =====================================================
       PIN NOTE
       ===================================================== */

    card
        .querySelector('[data-action="pin"]')
        .addEventListener("click", () => {

            /* Toggle pin status */
            note.pinned = !note.pinned;


            /* Update modification time */
            note.updatedAt =
                currentTime();


            /* Save changes */
            saveNotes();


            /* Refresh UI */
            renderNotes();


            /* Show message */
            showToast(
                note.pinned
                    ? "Note pinned"
                    : "Note unpinned"
            );
        });


    /* =====================================================
       EDIT NOTE
       ===================================================== */

    card
        .querySelector('[data-action="edit"]')
        .addEventListener(
            "click",
            () => {

                openEditModal(note);
            }
        );


    /* =====================================================
       COPY NOTE
       ===================================================== */

    card
        .querySelector('[data-action="copy"]')
        .addEventListener(
            "click",
            () => {

                const time =
                    currentTime();


                const copy = {
                    ...note,

                    id: createId(),

                    title:
                        `${note.title} (copy)`,

                    createdAt: time,

                    updatedAt: time,

                    pinned: false
                };


                /* Add copy to beginning */
                notes.unshift(copy);


                /* Save */
                saveNotes();


                /* Refresh UI */
                renderNotes();


                /* Notification */
                showToast("Note copied");
            }
        );


    /* =====================================================
       DELETE NOTE
       ===================================================== */

    card
        .querySelector('[data-action="delete"]')
        .addEventListener(
            "click",
            () => {

                if (
                    confirm(
                        "Delete this note?"
                    )
                ) {

                    notes =
                        notes.filter(
                            (item) =>
                                item.id !== note.id
                        );


                    saveNotes();

                    renderNotes();

                    showToast(
                        "Note deleted"
                    );
                }
            }
        );


    /* Return completed card */
    return card;
}


/* =========================================================
   14. EDIT NOTE MODAL
   ========================================================= */

/*
 * Open a modal window for editing a note.
 */
function openEditModal(note) {

    const modal =
        document.querySelector("#modal");


    /* Create modal HTML */
    modal.innerHTML = `

        <input
            class="modal-title-input"
            id="editTitle"
            value=""
        >


        <textarea
            class="modal-description-input"
            id="editDescription"
            rows="6"
        ></textarea>


        <div class="modal-bottom">

            <div
                id="editColors"
                class="color-picker"
            ></div>


            <div>

                <button
                    class="text-button"
                    id="cancelEdit"
                >
                    Cancel
                </button>


                <button
                    class="text-button strong"
                    id="saveEdit"
                >
                    Save
                </button>

            </div>

        </div>
    `;


    /* -----------------------------------------
       Fill Existing Note Data
       ----------------------------------------- */

    modal.querySelector(
        "#editTitle"
    ).value =
        note.title;


    modal.querySelector(
        "#editDescription"
    ).value =
        note.description;


    /* Current selected color */
    let selected = note.color;


    /* -----------------------------------------
       Update Edit Color
       ----------------------------------------- */

    const updateEditColor =
        (color) => {

            selected = color;


            renderColorPicker(
                modal.querySelector(
                    "#editColors"
                ),

                selected,

                updateEditColor
            );
        };


    /* Initial color picker */
    renderColorPicker(
        modal.querySelector(
            "#editColors"
        ),

        selected,

        updateEditColor
    );


    /* -----------------------------------------
       Cancel Button
       ----------------------------------------- */

    modal
        .querySelector("#cancelEdit")
        .addEventListener(
            "click",
            closeModal
        );


    /* -----------------------------------------
       Save Button
       ----------------------------------------- */

    modal
        .querySelector("#saveEdit")
        .addEventListener(
            "click",
            () => {

                const title =
                    modal
                        .querySelector("#editTitle")
                        .value
                        .trim();


                const description =
                    modal
                        .querySelector(
                            "#editDescription"
                        )
                        .value
                        .trim();


                /* Validate fields */
                if (
                    !title ||
                    !description
                ) {

                    showToast(
                        "Title and note text are required"
                    );

                    return;
                }


                /* Update note */
                note.title = title;

                note.description =
                    description;

                note.color =
                    selected;

                note.updatedAt =
                    currentTime();


                /* Save changes */
                saveNotes();


                /* Refresh notes */
                renderNotes();


                /* Close modal */
                closeModal();


                /* Show success message */
                showToast(
                    "Note updated"
                );
            }
        );


    /* Show modal */
    document
        .querySelector("#modalBackdrop")
        .classList
        .remove("hidden");
}


/* =========================================================
   15. CLOSE MODAL
   ========================================================= */

function closeModal() {

    document
        .querySelector("#modalBackdrop")
        .classList
        .add("hidden");
}


/* =========================================================
   16. NOTE COMPOSER
   ========================================================= */


/*
 * Open the note composer.
 */
document
    .querySelector("#takeNoteButton")
    .addEventListener(
        "click",
        () => {

            composerFields
                .classList
                .remove("hidden");


            document
                .querySelector(
                    "#takeNoteButton"
                )
                .classList
                .add("hidden");


            quickAdd.classList.add("open");


            /* Focus title input */
            newTitle.focus();
        }
    );


/*
 * Close the note composer.
 */
document
    .querySelector("#closeComposer")
    .addEventListener(
        "click",
        () => {

            composerFields
                .classList
                .add("hidden");


            document
                .querySelector(
                    "#takeNoteButton"
                )
                .classList
                .remove("hidden");


            quickAdd.classList.remove("open");
        }
    );


/* =========================================================
   17. NEW NOTE COLOR
   ========================================================= */

let selectedNewColor = "white";


/*
 * Change color of new note.
 */
function updateNewColor(color) {

    selectedNewColor = color;


    renderColorPicker(
        document.querySelector(
            "#newColors"
        ),

        selectedNewColor,

        updateNewColor
    );
}


/*
 * Render initial color picker.
 */
renderColorPicker(
    document.querySelector("#newColors"),

    selectedNewColor,

    updateNewColor
);


/* =========================================================
   18. SAVE NEW NOTE
   ========================================================= */

document
    .querySelector("#saveNote")
    .addEventListener(
        "click",
        () => {

            /* Validate input */
            if (
                !newTitle.value.trim() ||
                !newDescription.value.trim()
            ) {

                showToast(
                    "Title and note text are required"
                );

                return;
            }


            /* Get current time */
            const time =
                currentTime();


            /* Create new note */
            const newNote = {

                id: createId(),

                title:
                    newTitle.value.trim(),

                description:
                    newDescription.value.trim(),

                color:
                    selectedNewColor,

                createdAt: time,

                updatedAt: time,

                pinned: false
            };


            /* Add note to beginning */
            notes.unshift(newNote);


            /* Save notes */
            saveNotes();


            /* Clear input fields */
            newTitle.value = "";

            newDescription.value = "";


            /* Close composer */
            document
                .querySelector(
                    "#closeComposer"
                )
                .click();


            /* Refresh UI */
            renderNotes();


            /* Show notification */
            showToast(
                "Note created"
            );
        }
    );


/* =========================================================
   19. SEARCH NOTES
   ========================================================= */

document
    .querySelector("#searchInput")
    .addEventListener(
        "input",
        (event) => {

            /* Store search text */
            searchText =
                event.target.value;


            /* Update displayed notes */
            renderNotes();
        }
    );


/* =========================================================
   20. CLEAR SEARCH
   ========================================================= */

document
    .querySelector("#clearSearch")
    .addEventListener(
        "click",
        () => {

            /* Clear input */
            document
                .querySelector(
                    "#searchInput"
                )
                .value = "";


            /* Clear state */
            searchText = "";


            /* Refresh notes */
            renderNotes();
        }
    );


/* =========================================================
   21. REFRESH NOTES
   ========================================================= */

document
    .querySelector("#refreshButton")
    .addEventListener(
        "click",
        () => {

            /*
             * Reload notes from LocalStorage.
             */
            notes = loadNotes();


            /* Refresh UI */
            renderNotes();


            /* Notification */
            showToast(
                "Notes refreshed"
            );
        }
    );


/* =========================================================
   22. SIDEBAR NAVIGATION
   ========================================================= */

document
    .querySelectorAll(".keep-nav-item")
    .forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                /* Remove selected state */
                document
                    .querySelectorAll(
                        ".keep-nav-item"
                    )
                    .forEach(
                        (item) => {

                            item.classList
                                .remove(
                                    "selected"
                                );
                        }
                    );


                /* Select clicked button */
                button.classList.add(
                    "selected"
                );


                /* Update current view */
                activeView =
                    button.dataset.view;


                /* Refresh notes */
                renderNotes();
            }
        );
    });


/* =========================================================
   23. DELETE ALL NOTES
   ========================================================= */

document
    .querySelector("#clearAll")
    .addEventListener(
        "click",
        () => {

            /* Make sure notes exist */
            if (
                notes.length &&
                confirm(
                    "Delete all notes?"
                )
            ) {

                /* Remove all notes */
                notes = [];


                /* Save empty array */
                saveNotes();


                /* Refresh UI */
                renderNotes();


                /* Show notification */
                showToast(
                    "All notes deleted"
                );
            }
        }
    );


/* =========================================================
   24. CLOSE MODAL WHEN CLICKING OUTSIDE
   ========================================================= */

document
    .querySelector("#modalBackdrop")
    .addEventListener(
        "click",
        (event) => {

            /*
             * Close modal only when the user clicks
             * the dark background, not the modal itself.
             */
            if (
                event.target ===
                event.currentTarget
            ) {

                closeModal();
            }
        }
    );


/* =========================================================
   25. START APPLICATION
   ========================================================= */

/*
 * Render notes when the page first loads.
 */
renderNotes();
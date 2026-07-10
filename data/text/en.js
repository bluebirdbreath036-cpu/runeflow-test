(function(global){
  'use strict';

  function deepFreeze(value){
    if(!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.freeze(value);
    Object.keys(value).forEach(key => deepFreeze(value[key]));
    return value;
  }

  const textEn = deepFreeze({
  "journalEntries": [
    {
      "id": "departure_check",
      "chapter": "Before Departure",
      "order": 10,
      "title": "Departure Check",
      "body": [
        "I have finished the basic course.",
        "",
        "Now I can head out for field survey work.",
        "Even so, I was told to give the tuning board one last check before departure.",
        "",
        "Even the basic spells I used again and again in training can become hard to recover from in a survey zone if I use them at the wrong time.",
        "",
        "This is less about testing each movement one by one, and more about remembering what kind of situation each spell is meant for."
      ]
    },
    {
      "id": "tuning_board_blank_cards",
      "chapter": "Before Departure",
      "order": 20,
      "title": "The Tuning Board and Blank Cards",
      "body": [
        "The tuning board is a magical tool that lets humans handle mana from the magic layer.",
        "",
        "At its center is a crystal core. Around it are slots for blank cards made from plant material.",
        "",
        "Humans cannot handle mana directly. The crystal core receives mana from the magic layer and raises temporary magic sigils on the blank cards.",
        "",
        "The sigils that appear on the cards do not last long. Once used, they unravel, and a different sigil appears on the empty card.",
        "",
        "I saw it every day in training, but when I think about it, holding mana on a card even for a short time is a strange and remarkable technique."
      ]
    },
    {
      "id": "basic_spells",
      "chapter": "Before Departure",
      "order": 30,
      "title": "Basic Spells",
      "body": [
        "The first basic spells taught at the Tuning House are divided into four types.",
        "",
        "Quick, Strike, Heavy, and Recover.",
        "",
        "Quick is a fast spell. Strike is stable and easy to handle. Heavy is slow and heavy, but good at breaking the enemy's flow. Recover lets you regain your footing.",
        "",
        "All of them are forms humans can use after the crystal core shapes mana from the magic layer.",
        "",
        "In a survey zone, casting them blindly is not enough. I have to choose which spell fits the situation in front of me."
      ]
    },
    {
      "id": "tuning_composition",
      "chapter": "Before Departure",
      "order": 40,
      "title": "Frequency Balance",
      "body": [
        "Frequency balance adjusts which magic sigils the tuning board is more likely to raise on blank cards.",
        "",
        "Even with the same board, a different frequency balance changes the choices available during a survey.",
        "",
        "Adjusting the frequency balance with the results I bring back feels close to deciding how I want to use my own tuning board."
      ]
    },
    {
      "id": "first_field_survey",
      "chapter": "Field Survey",
      "order": 50,
      "title": "First Field Survey",
      "body": [
        "The air felt a little different once I stepped outside the living zone.",
        "",
        "Humans use tuning boards to handle the stable mana of the magic layer, but survey zones also have biases created by the local earthveins.",
        "",
        "Windy plateaus, mineral-rich caves, heat-laden mountainsides. The nature of magic changes little by little from land to land.",
        "",
        "The Tuning House told me to keep records. For the next explorer, and apparently so I do not lose sight of my own tuning."
      ]
    },
    {
      "id": "core_creature",
      "chapter": "Field Survey",
      "order": 60,
      "title": "Core Creatures",
      "body": [
        "Some magical creatures in the survey zones have adapted deeply to the local earthveins.",
        "",
        "Those with especially strong core reactions are called core creatures. It is not simply that they are large or powerful.",
        "",
        "They handle the land's bias as if it were part of their own bodies. Their core reactions are far stronger than those of other creatures in the same zone.",
        "",
        "They relate to mana in a way that is fundamentally different from us, who handle it through tuning boards."
      ]
    },
    {
      "id": "core_info",
      "chapter": "Field Survey",
      "order": 70,
      "title": "Core Information",
      "body": [
        "After synchronizing with a core creature, a small trace remained in the crystal core.",
        "",
        "The Tuning House seems to treat that trace as core information. It feels less like taking something, and more like a remnant of the creature's connection to the earthvein.",
        "",
        "I still do not understand how that trace will work, but the Tuning House explained that it is important information that may lead to new ways of handling the board.",
        "",
        "It is not something I can see, but it is certainly being treated as a result of the survey."
      ]
    },
    {
      "id": "core_sync",
      "chapter": "Field Survey",
      "order": 80,
      "title": "Core Synchronization",
      "body": [
        "Gaining core information is not the same as stealing a core.",
        "",
        "When a creature stops moving in battle, its core reaction surfaces as if it is unraveling. I align the tuning board's crystal core toward that reaction.",
        "",
        "The Tuning House calls this core synchronization.",
        "",
        "What we bring back is not life itself. Still, it is certain that we have touched the way that creature lived.",
        "",
        "That is why I feel I should not treat it as just another finding."
      ]
    },
    {
      "id": "atelier",
      "chapter": "Field Survey",
      "order": 90,
      "title": "Tuning House",
      "body": [
        "The Tuning House is not just a place that sends explorers out.",
        "",
        "Maintenance of tuning boards, restocking blank cards, checking traces left in crystal cores, organizing survey records, and comparing them with earthvein observations all happen here.",
        "",
        "Every time I return from a survey, the board is checked here. It can feel like I am exploring alone, but in truth many hands support this work.",
        "",
        "Forgetting that would probably be dangerous."
      ]
    },
    {
      "id": "research_resource",
      "chapter": "Field Survey",
      "order": 100,
      "title": "Research Resources",
      "body": [
        "Materials are not the only things brought back from surveys.",
        "",
        "Magical creature reactions, traces in the crystal core, biases shown by local earthveins, materials, and fragments of observation.",
        "",
        "Research resources are those findings organized into a form that can be used for tuning research.",
        "",
        "As numbers they look simple, but inside they are records accumulated little by little with every survey."
      ]
    },
    {
      "id": "earthvein_reaction",
      "chapter": "Danger Zone Survey",
      "order": 110,
      "title": "Earthvein Reaction",
      "body": [
        "After synchronizing with a primary creature in a survey zone, a stronger trace than usual remained in the crystal core.",
        "",
        "When the Tuning House examined it, they said it was not only a core-creature reaction. It also contained the bias of that land's earthvein.",
        "",
        "The earthvein itself does not appear directly. Instead, its bias and stagnation emerge as the nature of the land and its magical creatures. Humans handle mana from the magic layer with tuning boards.",
        "",
        "For a moment, the boundary between those things felt a little closer.",
        "",
        "The Tuning House said they would use this reaction as a clue to investigate the danger zones recorded by earlier explorers."
      ]
    },
    {
      "id": "danger_core_creature",
      "chapter": "Danger Zone Survey",
      "order": 120,
      "title": "Danger-Zone Core Creatures",
      "body": [
        "Danger zones contain heavier stagnation than normal survey zones.",
        "",
        "They are places where earthvein bias failed to return fully and stayed in the land for too long. There, magical creatures become strongly biased as well.",
        "",
        "The danger-zone core creatures in the prior records seem to be higher-order individuals confirmed in such places.",
        "",
        "They are different from ordinary primary creatures. More than merely strong, they are deeply adapted to the stagnation of the land itself.",
        "",
        "I understand why the Tuning House is cautious. Heading into a danger zone requires a judgment that compares prior records with current observations."
      ]
    },
    {
      "id": "prior_records",
      "chapter": "Danger Zone Survey",
      "order": 130,
      "title": "Prior Records",
      "body": [
        "The Tuning House keeps records left behind by past explorers.",
        "",
        "Which primary creatures were confirmed in which survey zones. What stagnation was found in which danger zones. What reactions the danger-zone core creatures left behind.",
        "",
        "Those records are valuable clues for the next explorer.",
        "",
        "But they are not the answers themselves.",
        "",
        "Tuning boards and crystal cores differ slightly depending on who uses them. Prior records can guide the way, but they do not mean I can walk the same path in exactly the same manner."
      ]
    },
    {
      "id": "record_discrepancy",
      "chapter": "Danger Zone Survey",
      "order": 140,
      "title": "Record Discrepancy",
      "body": [
        "After synchronizing with a danger-zone core creature, a fine engraved line remained in the crystal core.",
        "",
        "At first I thought it was the usual trace of a core reaction. But even after the Tuning House compared it with the prior records, they could not find anything similar.",
        "",
        "Was it missing from the records? Has the danger zone changed since the time of the earlier explorers? Or is it a line that remained only in my crystal core?",
        "",
        "I still do not know for certain.",
        "",
        "But the faces of the people at the Tuning House changed. Apparently this is not just a small error."
      ]
    },
    {
      "id": "tuning_form",
      "chapter": "Danger Zone Survey",
      "order": 160,
      "title": "Tuning Form",
      "body": [
        "The technicians at the Tuning House examined the engraved line left in the crystal core. They checked which magic sigils it affected and how far it could be incorporated into the frequency balance.",
        "",
        "After that, they adjusted my tuning board.",
        "",
        "The usable shape that resulted is apparently called a tuning form. Choosing a tuning form before a survey lets the influence of the crystal core's engraved line be reflected in the frequency balance.",
        "",
        "The Tuning House decided to call each form by the name of the danger-zone core creature. Even though the line remains in my own crystal core, selecting that name makes me remember the synchronization in that danger zone."
      ]
    },
    {
      "id": "resonance_reaction",
      "chapter": "Danger Zone Survey",
      "order": 170,
      "title": "Resonance Reaction",
      "body": [
        "After synchronizing with the second danger-zone core creature, the line left in the crystal core reacted by overlapping with the previous line.",
        "",
        "On site, it only felt like the tuning board reacted a little more strongly for an instant. But after returning, the Tuning House found that the two lines share a common arrangement.",
        "",
        "I should have synchronized with different creatures in different danger zones, yet the remaining traces are not completely independent.",
        "",
        "The Tuning House called this a resonance reaction.",
        "",
        "In the prior records, each danger-zone core creature reaction is treated separately. But inside my crystal core, they appear to overlap."
      ]
    },
    {
      "id": "record_overlap",
      "chapter": "Danger Zone Survey",
      "order": 180,
      "title": "Overlapping Records",
      "body": [
        "Prior records were left by earlier explorers.",
        "",
        "The stagnation of each danger zone, the reactions of danger-zone core creatures, and the observations left by earlier explorers are organized as separate surveys.",
        "",
        "This time, however, the engraved lines sat a little outside those categories.",
        "",
        "The Tuning House technicians examined the crystal core as if layering several records over one another.",
        "",
        "A trace that made no sense by itself showed a slightly different shape when it overlapped with another trace.",
        "",
        "Records are not answers. But there seem to be things that only become visible when they are layered together."
      ]
    },
    {
      "id": "confluence_alignment",
      "chapter": "Great Confluence",
      "order": 190,
      "title": "Confluence Alignment",
      "body": [
        "After synchronizing with the third danger-zone core creature, the engraved line left in the crystal core overlapped even more strongly with the previous two.",
        "",
        "I could not tell anything more on site. I only felt that the overlap of the lines in the crystal core had become clearer than before.",
        "",
        "After returning, the Tuning House carried out a long alignment.",
        "",
        "They compared the lines from the danger zones, prior records, and earthvein observations. As a result, they almost identified the location of the Great Confluence, where multiple earthveins return.",
        "",
        "The crystal core did not tell me the location. I think the Tuning House read the traces I brought back.",
        "",
        "Even so, without those traces, the next destination would not have come into view."
      ]
    },
    {
      "id": "great_confluence",
      "chapter": "Great Confluence",
      "order": 200,
      "title": "Great Confluence",
      "body": [
        "The term Great Confluence appeared in fragments even in the prior records.",
        "",
        "It is a place where multiple earthveins return on a large scale. There, the dense biased mana of the earthveins is thought to overlap and be evened out before it returns to the magic layer.",
        "",
        "For a long time, however, it seems to have been closer to a hypothesis.",
        "",
        "No one knew whether its location, or the clues that led to it, still remained in the same state.",
        "",
        "By aligning the three lines left in the danger zones, the Tuning House has almost identified the Great Confluence.",
        "",
        "Their refusal to call it certain feels very like the Tuning House. Still, I think the confidence is high enough to name it as the next survey destination."
      ]
    },
    {
      "id": "confluence_crystal",
      "chapter": "Great Confluence",
      "order": 210,
      "title": "Confluence Crystal",
      "body": [
        "There may be a structure called the Confluence Crystal at the Great Confluence.",
        "",
        "It is said to be crystallized mana formed when the biases of multiple earthveins overlap before returning to the magic layer.",
        "",
        "Descriptions like that apparently remain in the prior records.",
        "",
        "But few people have seen the real thing. We do not know whether it still exists, or whether it can be synchronized with using a tuning board.",
        "",
        "If the Confluence Crystal truly exists, the biases of different lands should remain there like layers.",
        "",
        "The engraved lines left in my crystal core are clues for approaching it.",
        "",
        "To confirm that, I will head for the Great Confluence."
      ]
    },
    {
      "id": "complete_tuning_theory",
      "chapter": "Complete Tuning",
      "order": 220,
      "title": "Complete Tuning Theory",
      "body": [
        "A research topic called Complete Tuning Theory has been added.",
        "",
        "It is apparently a theory for forcibly stabilizing the circulation between earthveins and the magic layer by using the Great Confluence.",
        "",
        "It might suppress the stagnation of danger zones and reduce the emergence of core creatures.",
        "",
        "From the standpoint of protecting human living zones, it is unquestionably rational. I think it is one of the answers the Tuning House has long sought.",
        "",
        "But the documents included repeated warnings.",
        "",
        "Complete Tuning may not erase only stagnation. It may also even out the natural accumulation and bias of each land.",
        "",
        "Reducing danger, and thinning the magical ecology unique to that land.",
        "",
        "Those two things may be opposite sides of the same phenomenon."
      ]
    },
    {
      "id": "complete_tuning_stop",
      "chapter": "Complete Tuning",
      "order": 230,
      "title": "Complete Tuning Stop",
      "body": [
        "Complete Tuning Theory has been incorporated into the tuning board.",
        "",
        "The Tuning House technician remained cautious to the end. I was told this is not a normal adjustment, but a dangerous one built on synchronization at the Great Confluence.",
        "",
        "Apparently it can temporarily fix the flow of mana in place.",
        "",
        "It seems like a useful technique. But this is not tuning meant to read the flow. It is tuning meant to stop it.",
        "",
        "I want to remember that difference."
      ]
    },
    {
      "id": "toward_great_confluence",
      "chapter": "Great Confluence",
      "order": 240,
      "title": "Toward the Great Confluence",
      "body": [
        "Preparations to head for the Great Confluence are complete.",
        "",
        "A place that remained only in fragments of prior records. A place whose location was finally almost identified by aligning the lines from the danger zones.",
        "",
        "Is the Confluence Crystal really there? If it is, can it be synchronized with by a tuning board?",
        "",
        "There are still so many unknowns.",
        "",
        "But by comparing the core information and engraved lines gathered so far, the next destination has come into view.",
        "",
        "The traces left in my own crystal core are becoming clues that decide where I go next.",
        "",
        "Thinking of that is a little frightening. But after coming this far, I have no choice but to confirm it."
      ]
    },
    {
      "id": "symbiotic_tuning_result",
      "chapter": "Outcome",
      "order": 250,
      "title": "The Outcome of Symbiotic Tuning",
      "body": [
        "There was a Confluence Crystal at the Great Confluence.",
        "",
        "As the prior records described, it was a crystal where multiple earthvein reactions overlapped like layers.",
        "",
        "When I aligned the tuning board, the engraved lines in the crystal core reacted one by one.",
        "",
        "The stagnation in the danger zones did not vanish. The biases of the lands did not disappear.",
        "",
        "But part of the flow that had been stuck seems to have recovered its path back to the magic layer.",
        "",
        "The Tuning House said this will be treated as the result of Symbiotic Tuning.",
        "",
        "It does not mean everything is completely safe. Danger zones may still appear.",
        "",
        "Even so, there is a way to read only the stagnation and return the flow without erasing the bias of each land.",
        "",
        "Knowing that may slightly change the distance between humans and magical ecology."
      ]
    },
    {
      "id": "complete_tuning_result",
      "chapter": "Outcome",
      "order": 260,
      "title": "The Outcome of Complete Tuning",
      "body": [
        "At the Great Confluence, I carried out Complete Tuning.",
        "",
        "Through the tuning board, I felt the multiple earthvein reactions left in the Confluence Crystal quietly align one by one.",
        "",
        "The stagnation in the danger zones faded rapidly. Observation records related to core creatures also began to decrease sharply.",
        "",
        "The Tuning House called it a success.",
        "",
        "In truth, human living zones will likely become safer. The dangers in survey zones will decrease. The risk of being caught in earthvein disturbances will decrease as well.",
        "",
        "But the records I saw after returning listed many vanished reactions.",
        "",
        "The movement of magical creatures. The silence of core reactions. The weakening of each land's accumulation and bias.",
        "",
        "Complete Tuning erased the stagnation. At the same time, it evened out the biases the lands had carried.",
        "",
        "Looking at a world that has become quiet, I still do not know whether I can call this peace."
      ]
    },
    {
      "id": "survey_record_end",
      "chapter": "Outcome",
      "order": 270,
      "title": "End of the Survey Record",
      "body": [
        "This survey left many traces on my tuning board.",
        "",
        "Traces of core reactions. Engraved lines from danger zones. Reactions from aligning with the Confluence Crystal.",
        "",
        "None of them were things I could have imagined in the first training room.",
        "",
        "The tuning board was not merely a tool for handling magic. It was a tool for standing between the land, magical ecology, and human living zones.",
        "",
        "I do not know what the Tuning House will choose from here. I do not yet know where I will go next, either.",
        "",
        "But whenever I see a magic sigil appear on a blank card, I think this:",
        "",
        "This is something borrowed from the flow of the world. That is why I have to keep thinking about how I handle it."
      ]
    }
  ],
  "story": {
    "prologue": {
      "topline": "Prologue",
      "title": "Toward My First Field Survey",
      "body": [
        "Beyond human living zones,",
        "magical ecologies spread according to each land.",
        "",
        "As the range of human activity expands,",
        "dangerous creatures have begun to appear even near living zones.",
        "",
        "To understand magical ecology,",
        "the Tuning House sends explorers to survey zones across the land.",
        "",
        "After finishing training at the Tuning House,",
        "I too will take my own tuning board",
        "and head out on my first field survey.",
        "",
        "Now I am one of the explorers too.",
        "",
        "Before I depart,",
        "I should review how to handle the tuning board one more time."
      ]
    },
    "tutorial": {
      "guidedIntros": {
        "strikeBasic": {
          "guidedIntro": {
            "title": "Strike: Standard Spell",
            "stats": [
              "Cast: Normal",
              "Power: Medium"
            ],
            "note": "It has no special effect, but it is easy to handle."
          }
        },
        "quickBasic": {
          "guidedIntro": {
            "title": "Quick: Fast Disruption",
            "stats": [
              "Cast: Short",
              "Power: Low"
            ],
            "note": "Against a long enemy cast, disruption that delays activation is very effective."
          }
        },
        "heavyBasic": {
          "guidedIntro": {
            "title": "Heavy: High Power and Break",
            "stats": [
              "Cast: Long",
              "Power: High"
            ],
            "note": "This spell can break enemy magic.\nIts cast is long, so think carefully before using it."
          }
        },
        "recoverBasic": {
          "guidedIntro": {
            "title": "Recover: Healing and Endurance",
            "stats": [
              "Cast: Normal",
              "Healing: Low"
            ],
            "note": "This spell restores HP.\nAlso, you take reduced damage while not casting, so make use of that."
          }
        }
      }
    },
    "unlockNoticeCards": {
      "preset": {
        "icon": "🧭",
        "title": "Record Discrepancy",
        "body": "An engraved line not found in prior records remains in the tuning board's crystal core. You can now choose a tuning form before a survey."
      },
      "research": {
        "icon": "🔬",
        "title": "The Tuning House has been unlocked in the menu bar.",
        "body": "Use acquired research resources to advance tuning research that helps future surveys."
      }
    },
    "unlockNotices": [
      {
        "id": "departure_check",
        "unlockRank": 1,
        "milestone": {
          "title": "Departure Check",
          "body": [
            "Before heading out on a field survey,",
            "review how to handle the tuning board."
          ]
        },
        "unlockJournals": [
          "departure_check",
          "tuning_board_blank_cards",
          "basic_spells",
          "tuning_composition"
        ]
      },
      {
        "id": "field_survey_start",
        "unlockRank": 2,
        "milestone": {
          "title": "Field Survey Start",
          "body": [
            "The tuning board check is complete.",
            "Now you will head to your first survey-zone investigation."
          ]
        },
        "unlockJournals": [
          "first_field_survey"
        ]
      },
      {
        "id": "atelier_unlock",
        "unlockRank": 10,
        "milestone": {
          "title": "Tuning House",
          "body": [
            "The first survey result",
            "has been brought back to the Tuning House."
          ]
        },
        "system": {
          "title": "Tuning House Unlocked",
          "body": [
            "The Tuning House is now available.",
            "Use research resources to advance tuning research."
          ]
        },
        "unlockJournals": [
          "atelier",
          "research_resource"
        ]
      },
      {
        "id": "core_sync",
        "unlockRank": 20,
        "milestone": {
          "title": "Core Synchronization",
          "body": [
            "Through synchronization with a core creature,",
            "a trace of a core reaction remains in the crystal core."
          ]
        },
        "unlockJournals": [
          "core_creature",
          "core_info",
          "core_sync"
        ]
      },
      {
        "id": "earthvein_reaction",
        "unlockRank": 30,
        "milestone": {
          "title": "Earthvein Reaction",
          "body": [
            "After synchronization with the survey zone's primary creature,",
            "a trace thought to come from the earthvein remains in the crystal core."
          ]
        },
        "system": {
          "title": "Danger Zone Survey Records",
          "body": [
            "You can now review danger zones recorded by prior explorers.",
            "Permission from the Tuning House is required before surveying them."
          ]
        },
        "unlockJournals": [
          "earthvein_reaction",
          "danger_core_creature",
          "prior_records"
        ]
      },
      {
        "id": "record_discrepancy",
        "unlockRank": 40,
        "milestone": {
          "title": "Record Discrepancy",
          "body": [
            "After synchronization with a danger-zone core creature,",
            "an engraved line remains in the crystal core that prior records cannot fully explain."
          ]
        },
        "system": {
          "title": "Tuning Form Unlocked",
          "body": [
            "Tuning forms are now available through tuning board adjustment.",
            "You can now choose a tuning form before a survey."
          ]
        },
        "unlockJournals": [
          "record_discrepancy",
          "tuning_form"
        ]
      },
      {
        "id": "resonance_reaction",
        "unlockRank": 50,
        "milestone": {
          "title": "Resonance Reaction",
          "body": [
            "The engraved lines left by danger-zone synchronizations",
            "reacted by overlapping inside the crystal core."
          ]
        },
        "unlockJournals": [
          "resonance_reaction",
          "record_overlap"
        ]
      },
      {
        "id": "confluence_alignment",
        "unlockRank": 60,
        "milestone": {
          "title": "Confluence Alignment",
          "body": [
            "The engraved lines left by danger-zone synchronizations were aligned at the Tuning House.",
            "The location of the Great Confluence, where multiple earthveins return, has been almost identified."
          ]
        },
        "system": {
          "title": "Great Confluence Survey Unlocked",
          "body": [
            "Survey of the Great Confluence is now available."
          ]
        },
        "unlockJournals": [
          "confluence_alignment",
          "great_confluence",
          "confluence_crystal",
          "toward_great_confluence"
        ]
      },
      {
        "id": "complete_tuning_theory",
        "unlockRank": 70,
        "milestone": {
          "title": "Complete Tuning Theory",
          "body": [
            "Through the Great Confluence,",
            "this theory stabilizes the circulation between earthveins and the magic layer."
          ]
        },
        "system": {
          "title": "Complete Tuning Stop Unlocked",
          "body": [
            "Complete Tuning Stop is now available.",
            "You can fix the flow of mana during battle.",
            "Use the button above the standby row, or press T / Space."
          ]
        },
        "unlockJournals": [
          "complete_tuning_theory",
          "complete_tuning_stop"
        ]
      },
      {
        "id": "symbiotic_tuning_result",
        "unlockRank": 80,
        "milestone": {
          "title": "Symbiotic Tuning",
          "body": [
            "Several days have passed since the Great Confluence survey.",
            "",
            "Even after synchronization with the Confluence Crystal, the earthvein stagnation did not disappear.",
            "There is still a chance that dangerous creatures may appear near living zones.",
            "",
            "Even so, the Tuning House observation records changed.",
            "By comparing the traces gathered in each land, signs of stagnation can now be read earlier than before.",
            "",
            "Symbiotic Tuning was not synchronization meant to stop the flow.",
            "It was synchronization for reading the flow, loosening disturbances, and continuing to search for the right distance.",
            "",
            "Complete safety cannot be obtained.",
            "But a path remains where magical ecology can continue to exist without fully evening out each land's accumulation and bias.",
            "",
            "The tuning board's crystal core still faintly holds traces from the lands visited.",
            "They became the first guidepost for continuing surveys between living zones and survey zones."
          ]
        },
        "unlockJournals": [
          "symbiotic_tuning_result",
          "survey_record_end"
        ]
      },
      {
        "id": "complete_tuning_result",
        "unlockRank": 81,
        "milestone": {
          "title": "Complete Tuning",
          "body": [
            "Several days have passed since the Great Confluence survey.",
            "",
            "After synchronization with the Confluence Crystal, reports of dangerous creatures near living zones began to decline little by little.",
            "The Tuning House observation records also note that earthvein stagnation is weakening.",
            "",
            "Complete Tuning pushed danger away from places close to human life.",
            "Safer times will likely last longer than before.",
            "",
            "That was what many people wanted.",
            "",
            "But as the stagnation was suppressed, each land's natural accumulation and bias stopped seeping to the surface as strongly as before.",
            "",
            "Keeping danger away also meant quieting the presence of the magical ecology in the survey zones.",
            "",
            "Inside a flow that has been completely ordered,",
            "the world became far safer than before, and far quieter."
          ]
        },
        "unlockJournals": [
          "complete_tuning_result",
          "survey_record_end"
        ]
      }
    ],
    "dangerCoreIntro": {
      "title": "{masteryLabel}",
      "body": "You are about to enter battle with a danger-zone core creature.",
      "choiceLabel": "Proceed to Battle",
      "choiceDesc": ""
    },
    "finalBossIntro": {
      "title": "Confluence Crystal Reaction Body",
      "body": "You are about to begin the final synchronization with the Confluence Crystal.",
      "choiceLabel": "Proceed to Battle",
      "choiceDesc": ""
    },
    "finalGateClear": {
      "title": "Final Synchronization Complete",
      "body": "Final synchronization with the Confluence Crystal is complete.",
      "choiceLabel": "To Area Select",
      "choiceDesc": "Return to Area Select and continue the next test."
    },
    "masteryClear": {
      "title": "Record Discrepancy",
      "body": "An engraved line not found in prior records remains in the tuning board crystal core. You can now choose a tuning form before a survey.{finalGateLine}",
      "finalGateUnlocked": " The Great Confluence survey has also been unlocked.",
      "choiceLabel": "To Final Survey Result",
      "choiceDesc": "Review this survey summary."
    },
    "finalBossLines": {
      "trigger": "Open the earthvein.",
      "quick": "Etch the swift sigil.",
      "rush": "Etch the unwavering sigil.",
      "finish": "Etch the unwavering sigil.",
      "resume": "Layer the traces from each land."
    },
    "epilogue": {
      "symbiosis": "symbiotic_tuning_result",
      "completeTuning": "complete_tuning_result"
    }
  },
  "rewards": {
    "byId": {
      "ind_quick_p2": {
        "name": "Quick Frequency +2",
        "heading": "Frequency Gain",
        "effect": "Quick Frequency +2 / Replenishment Interval -0.02s"
      },
      "ind_strike_p2": {
        "name": "Strike Frequency +2",
        "heading": "Frequency Gain",
        "effect": "Strike Frequency +2 / Max HP +4"
      },
      "ind_heavy_p2": {
        "name": "Heavy Frequency +2",
        "heading": "Frequency Gain",
        "effect": "Heavy Frequency +2 / Disruption Taken Reduction 6%"
      },
      "ind_recover_p2": {
        "name": "Recover Frequency +2",
        "heading": "Frequency Gain",
        "effect": "Recover Frequency +2 / Damage Taken Reduction 4%"
      },
      "ind_quick_p3": {
        "name": "Quick Frequency +3",
        "heading": "Frequency Gain",
        "effect": "Quick Frequency +3 / Replenishment Interval -0.03s"
      },
      "ind_strike_p3": {
        "name": "Strike Frequency +3",
        "heading": "Frequency Gain",
        "effect": "Strike Frequency +3 / Max HP +6"
      },
      "ind_heavy_p3": {
        "name": "Heavy Frequency +3",
        "heading": "Frequency Gain",
        "effect": "Heavy Frequency +3 / Disruption Taken Reduction 9%"
      },
      "ind_recover_p3": {
        "name": "Recover Frequency +3",
        "heading": "Frequency Gain",
        "effect": "Recover Frequency +3 / Damage Taken Reduction 6%"
      },
      "ind_all_p1": {
        "name": "All Four Frequencies +1",
        "heading": "Frequency Gain",
        "effect": "All four Frequencies +1"
      },
      "ind_all_p2": {
        "name": "All Four Frequencies +2",
        "heading": "Frequency Gain",
        "effect": "All four Frequencies +2"
      },
      "pow_quick_add1": {
        "name": "Quick Base Power +1",
        "heading": "Base Power",
        "effect": "Quick Base Power +1"
      },
      "pow_strike_add2": {
        "name": "Strike Base Power +2",
        "heading": "Base Power",
        "effect": "Strike Base Power +2"
      },
      "pow_heavy_add4": {
        "name": "Heavy Base Power +4",
        "heading": "Base Power",
        "effect": "Heavy Base Power +4"
      },
      "dmg_quick_p10": {
        "name": "Quick Power +10%",
        "heading": "Power",
        "effect": "Quick Power +10%"
      },
      "dmg_strike_p10": {
        "name": "Strike Power +10%",
        "heading": "Power",
        "effect": "Strike Power +10%"
      },
      "dmg_heavy_p10": {
        "name": "Heavy Power +10%",
        "heading": "Power",
        "effect": "Heavy Power +10%"
      },
      "dmg_quick_p15": {
        "name": "Quick Power +15%",
        "heading": "Power",
        "effect": "Quick Power +15%"
      },
      "dmg_strike_p15": {
        "name": "Strike Power +15%",
        "heading": "Power",
        "effect": "Strike Power +15%"
      },
      "dmg_heavy_p15": {
        "name": "Heavy Power +15%",
        "heading": "Power",
        "effect": "Heavy Power +15%"
      },
      "dmg_all_p5": {
        "name": "Damage Dealt +6%",
        "heading": "Dmg Dealt",
        "effect": "Damage Dealt +6%"
      },
      "dmg_all_p10": {
        "name": "Damage Dealt +9%",
        "heading": "Dmg Dealt",
        "effect": "Damage Dealt +9%"
      },
      "sp_interrupt_mul_m10": {
        "name": "Disruption Taken Reduction 60%",
        "heading": "Disruption Reduction",
        "effect": "Disruption Taken Reduction 60%"
      },
      "sp_cast_all_m10": {
        "name": "All Cast Time -20%",
        "heading": "Cast Time",
        "effect": "All Cast Time -20%"
      },
      "ind_any_p4": {
        "name": "One Frequency +4",
        "heading": "Frequency Shift",
        "effect": "Choose one spell line: Frequency +4"
      },
      "ind_reforge_any_p3_m2": {
        "name": "Frequency Reforge +4 / -2",
        "heading": "Frequency Rebalance",
        "effect": "Choose one spell line: Frequency +4 / choose another: -2"
      },
      "sp_draw_interval_m01": {
        "name": "Replenishment Interval -0.3s",
        "heading": "Replenishment",
        "effect": "Replenishment Interval -0.3s"
      },
      "sp_quick_complete_strike_cast_m10_2s": {
        "name": "Chain: Quick → Strike / Cast Time -60%, Damage +20%",
        "heading": "Flow Trace",
        "effect": "Chain: Quick → Strike\nCast Time -60%, Damage +20%"
      },
      "sp_strike_complete_heavy_interrupt_m10_3s": {
        "name": "Chain: Strike → Heavy / Cast Time -40%, Damage +35%",
        "heading": "Flow Trace",
        "effect": "Chain: Strike → Heavy\nCast Time -40%, Damage +35%"
      },
      "sp_heavy_complete_recover_cast_m15_3s": {
        "name": "Chain: Heavy → Recover / Cast Time -50%, Healing +4",
        "heading": "Flow Trace",
        "effect": "Chain: Heavy → Recover\nCast Time -50%, Healing +4"
      },
      "sp_recover_complete_quick_interrupt_p10_3s": {
        "name": "Chain: Recover → Quick / Replenishment -1.0s, HP +3",
        "heading": "Flow Trace",
        "effect": "Chain: Recover → Quick\nReplenishment -1.0s, HP +3"
      },
      "sp_discard_attack": {
        "name": "Unraveled Attack Trace",
        "heading": "On Discard",
        "effect": "When a sigil card is discarded, the next attack card that begins casting deals +25% damage."
      },
      "sp_discard_shift": {
        "name": "Retired Finding",
        "heading": "Retired",
        "effect": "Retired; this candidate does not appear."
      },
      "sp_discard_jam": {
        "name": "Unraveled Jam Trace",
        "heading": "On Discard",
        "effect": "On discard: Next Replenishment -0.5s, +1.0s base delay to the enemy casting sigil closest to completion, and Discard CD -1.0s."
      },
      "sp_post_cast_lock_m50": {
        "name": "Post-Cast Lock Removed",
        "heading": "Post-Cast Lock",
        "effect": "Post-cast lock time becomes 0s."
      },
      "core_any_lv1": {
        "name": "Core Upgrade",
        "heading": "Core Upgrade",
        "effect": "Choose one active core and raise its level by 1."
      },
      "core_expand": {
        "name": "Core Expansion",
        "heading": "Core Expansion",
        "effect": "Choose an additional core to activate from an active line."
      },
      "core_awaken": {
        "name": "Forced Activation",
        "heading": "Forced Activation",
        "effect": "Force a core to activate without meeting its frequency requirement."
      },
      "hp_max_p8": {
        "name": "Max HP +10",
        "heading": "Max HP",
        "effect": "Max HP +10"
      },
      "hp_max_p12": {
        "name": "Max HP +15",
        "heading": "Max HP",
        "effect": "Max HP +15"
      },
      "sp_dmg_taken_m05": {
        "name": "Damage Taken Reduction 8%",
        "heading": "Dmg Taken",
        "effect": "Damage Taken Reduction 8%"
      },
      "sp_dmg_taken_m08": {
        "name": "Damage Taken Reduction 12%",
        "heading": "Dmg Taken",
        "effect": "Damage Taken Reduction 12%"
      },
      "sp_dmg_taken_casting_m10": {
        "name": "Casting Damage Taken Reduction 12%",
        "heading": "Dmg Taken",
        "effect": "Casting Damage Taken Reduction 12%"
      },
      "sp_dmg_taken_casting_m15": {
        "name": "Casting Damage Taken Reduction 18%",
        "heading": "Dmg Taken",
        "effect": "Casting Damage Taken Reduction 18%"
      },
      "sp_dmg_taken_idle_m10": {
        "name": "Idle Damage Taken Reduction 16%",
        "heading": "Dmg Taken",
        "effect": "Idle Damage Taken Reduction 16%"
      },
      "sp_dmg_taken_idle_m15": {
        "name": "Idle Damage Taken Reduction 24%",
        "heading": "Dmg Taken",
        "effect": "Idle Damage Taken Reduction 24%"
      },
      "sp_dmg_taken_flat_m1": {
        "name": "Final Damage Taken Reduction 2",
        "heading": "Durability",
        "effect": "Final Damage Taken Reduction 2"
      },
      "sp_slot_break_guard_p1": {
        "name": "Heavy Guard",
        "heading": "Heavy Guard",
        "effect": "Once each battle, completely negate the first enemy Heavy. Until consumed, Damage Taken Reduction 15%."
      },
      "trim_quick_offense": {
        "name": "Quick Compression",
        "heading": "Frequency Compression",
        "effect": "Quick Frequency -2, Damage Dealt +5%, Disruption Taken Reduction 8%"
      },
      "trim_strike_offense": {
        "name": "Strike Compression",
        "heading": "Frequency Compression",
        "effect": "Strike Frequency -2, Damage Dealt +5%, Disruption Taken Reduction 8%"
      },
      "trim_heavy_offense": {
        "name": "Heavy Compression",
        "heading": "Frequency Compression",
        "effect": "Heavy Frequency -2, Damage Dealt +5%, Disruption Taken Reduction 8%"
      },
      "trim_recover_offense": {
        "name": "Recover Compression",
        "heading": "Frequency Compression",
        "effect": "Recover Frequency -2, Damage Dealt +5%, Disruption Taken Reduction 8%"
      },
      "ind_reforge_any_p3_m3": {
        "name": "Frequency Reforge +3 / -3",
        "heading": "Frequency Rebalance",
        "effect": "Choose one spell line: Frequency +3 / choose another: -3"
      },
      "legend_inscription_plus1": {
        "name": "Inscription Amplification",
        "heading": "Inscription",
        "effect": "Active core inscription targets +1"
      },
      "legend_attack_recover_power": {
        "name": "Attack and Recovery Surge",
        "heading": "Attack / Recovery",
        "effect": "Attack Card Power +30%, Recover Healing +3"
      },
      "legend_hp_damage_guard": {
        "name": "Life Guard",
        "heading": "HP Guard",
        "effect": "Max HP +30, Damage Taken Reduction 20%"
      },
      "track_threshold_quick_draw": {
        "name": "Quick Frequency 7/11/15+ / Quick completion shortens replenishment",
        "heading": "Frequency Plan",
        "effect": "Quick Frequency 7/11/15+\nQuick completion: Replenishment -0.10s / -0.15s / -0.20s"
      },
      "track_threshold_strike_damage": {
        "name": "Strike Frequency 7/11/15+ / Strike Power rises",
        "heading": "Frequency Plan",
        "effect": "Strike Frequency 7/11/15+\nStrike Power +10% / +15% / +20%"
      },
      "track_threshold_heavy_cast": {
        "name": "Heavy Frequency 7/11/15+ / Heavy Cast Time shortens",
        "heading": "Frequency Plan",
        "effect": "Heavy Frequency 7/11/15+\nHeavy Cast Time -6% / -9% / -12%"
      },
      "track_threshold_recover_heal": {
        "name": "Recover Frequency 7/11/15+ / Recover Healing rises",
        "heading": "Frequency Plan",
        "effect": "Recover Frequency 7/11/15+\nRecover Healing +2 / +3 / +4"
      },
      "core_resonance_knife_quick_draw": {
        "name": "Core Echo: Wind / Tempo Support",
        "heading": "Core Echo: Wind",
        "effect": "Haste Cast Time -5pt / Quick Extra Disruption +5pt."
      },
      "core_resonance_sword_stack": {
        "name": "Core Ascension: Steel / Stack Trace",
        "heading": "Core Ascension: Steel",
        "effect": "On Strike completion, 25% chance to gain Steel stack +1."
      },
      "core_resonance_hammer_break_lock": {
        "name": "Core Echo: Rock / Stagger Deepening",
        "heading": "Core Echo: Rock",
        "effect": "Stagger Disruption +10pt and duration +1.0s."
      },
      "core_resonance_lightning_burst_damage": {
        "name": "Core Echo: Lightning / Shock Burst",
        "heading": "Core Echo: Lightning",
        "effect": "Shock burst damage +25%."
      },
      "core_resonance_ice_freeze_time": {
        "name": "Core Echo: Ice / Freeze Extension",
        "heading": "Core Echo: Ice",
        "effect": "Freeze duration +0.2s."
      },
      "core_resonance_fire_burn_damage": {
        "name": "Core Echo: Fire / Burn Damage +10%, Instant +20%",
        "heading": "Core Echo: Fire",
        "effect": "Burn damage +10%; Burn instant damage +20%."
      },
      "core_resonance_heal_regen_time": {
        "name": "Core Echo: Life / Vitality Refresh",
        "heading": "Core Echo: Life",
        "effect": "Vitality healing +20%. When Vitality is refreshed, trigger its remaining healing before refreshing it."
      },
      "core_resonance_barrier_amount": {
        "name": "Core Echo: Crystal / Barrier Growth",
        "heading": "Core Echo: Crystal",
        "effect": "Barrier durability +20%."
      },
      "core_unique_knife_interrupt_draw": {
        "name": "Core Ascension: Wind / Quick Return",
        "heading": "Core Ascension: Wind",
        "effect": "Quick return chance +10pt."
      },
      "core_unique_sword_followup_power": {
        "name": "Core Echo: Steel / Follow-up Power",
        "heading": "Core Echo: Steel",
        "effect": "Steel follow-up power +30pt."
      },
      "core_unique_hammer_break_momentum": {
        "name": "Core Ascension: Rock / Break Priority",
        "heading": "Core Ascension: Rock",
        "effect": "Break target priority: Heavy > Recover > Strike > Quick."
      },
      "core_unique_lightning_extra_stack": {
        "name": "Core Ascension: Lightning / Extra Shock",
        "heading": "Core Ascension: Lightning",
        "effect": "Extra Shock stack chance on Quick completion +50pt."
      },
      "core_unique_ice_shatter_bonus": {
        "name": "Core Ascension: Ice / Fragile Control",
        "heading": "Core Ascension: Ice",
        "effect": "Damage to Fragile enemies +10pt, fragility duration +1.0s."
      },
      "core_unique_fire_burst": {
        "name": "Core Ascension: Fire / Burn Extension",
        "heading": "Core Ascension: Fire",
        "effect": "Burn duration +4.0s."
      },
      "core_unique_heal_hot_guard": {
        "name": "Core Ascension: Life / Vitality Surge",
        "heading": "Core Ascension: Life",
        "effect": "Vitality duration +2.0s. While Vitality is active, Quick / Strike / Heavy Power +10pt."
      },
      "core_unique_barrier_thickened_wall": {
        "name": "Core Ascension: Crystal / Reflection",
        "heading": "Core Ascension: Crystal",
        "effect": "Barrier reflection rate +10pt / fixed reflection +1."
      },
      "sp_mid_band_offense": {
        "name": "Balance Offence",
        "heading": "Balance Offence",
        "effect": "For each spell line with Frequency 3-6: Damage Dealt +3%, Disruption Taken Reduction 5%."
      },
      "sp_low_total_offense": {
        "name": "Lean Offence",
        "heading": "Lean Offence",
        "effect": "Total Frequency 20 or less: Damage Dealt +6% / Disruption Taken Reduction 10%. Total 12 or less: effects doubled."
      },
      "unique_stable_hp_guard": {
        "name": "Steady Guard",
        "heading": "Steady Form",
        "effect": "Max HP +8 / Damage Taken Reduction 6%"
      },
      "unique_stable_attack_guard": {
        "name": "Steady Offence Guard",
        "heading": "Steady Form",
        "effect": "Damage Dealt +5% / Damage Taken Reduction 6%"
      },
      "unique_stable_hp_attack": {
        "name": "Steady Growth",
        "heading": "Steady Form",
        "effect": "Max HP +8 / Damage Dealt +5%"
      }
    }
  },
  "game": {
    "cards": {
      "quick": {
        "name": "Quick",
        "desc": "Fast disruption for opening small gaps in an enemy cast"
      },
      "strike": {
        "name": "Strike",
        "desc": "A steady, standard attack spell"
      },
      "heavy": {
        "name": "Heavy",
        "desc": "A long-cast decisive blow that can break enemy sigils"
      },
      "recover": {
        "name": "Recover",
        "desc": "Recover time and rebuild your footing"
      }
    },
    "starterPresets": {
      "standard": {
        "label": "Basic Form",
        "toolbarLabel": "Basic"
      },
      "quick": {
        "label": "Quick-Leaning",
        "toolbarLabel": "Quick"
      },
      "heavy": {
        "label": "Heavy-Leaning",
        "toolbarLabel": "Heavy"
      },
      "sustain": {
        "label": "Endurance-Leaning",
        "toolbarLabel": "Endurance"
      },
      "gladiator": {
        "label": "Valga, the Iron Shell",
        "toolbarLabel": "Valga"
      },
      "sorcerer": {
        "label": "Mirazel of Tangled Sigils",
        "toolbarLabel": "Mirazel"
      },
      "priest": {
        "label": "Sephira of Tree Crystal",
        "toolbarLabel": "Sephira"
      }
    },
    "enemyTypes": {
      "balanced": {
        "label": "Balanced Type"
      },
      "quick": {
        "label": "Quick Type"
      },
      "heavy": {
        "label": "Heavy-Focused Type"
      },
      "knife": {
        "label": "Wind Type"
      },
      "hammer": {
        "label": "Rock Type"
      },
      "heal": {
        "label": "Life Type"
      },
      "fire": {
        "label": "Fire Type"
      },
      "ice": {
        "label": "Ice Type"
      },
      "lightning": {
        "label": "Lightning Type"
      },
      "barrier": {
        "label": "Crystal Type"
      },
      "final_gate": {
        "label": "Confluence Crystal Reaction Body"
      },
      "sword": {
        "label": "Steel Type"
      },
      "gladiator": {
        "label": "Valga, the Iron Shell"
      },
      "sorcerer": {
        "label": "Mirazel of Tangled Sigils"
      },
      "priest": {
        "label": "Sephira of Tree Crystal"
      }
    },
    "areaStageRoles": {
      "1": {
        "label": "Core Lv1 Creature"
      },
      "2": {
        "label": "Minor Creature 1"
      },
      "3": {
        "label": "Minor Creature 2"
      },
      "4": {
        "label": "Core Lv2 Creature"
      },
      "5": {
        "label": "Minor Creature 3"
      },
      "6": {
        "label": "Minor Creature 4"
      },
      "7": {
        "label": "Primary Core Creature"
      }
    },
    "themes": {
      "knife": {
        "label": "Wind"
      },
      "sword": {
        "label": "Steel"
      },
      "hammer": {
        "label": "Rock"
      },
      "lightning": {
        "label": "Lightning"
      },
      "ice": {
        "label": "Ice"
      },
      "fire": {
        "label": "Fire"
      },
      "heal": {
        "label": "Life"
      },
      "barrier": {
        "label": "Crystal"
      }
    },
    "cores": {
      "quick": {
        "label": "Quick"
      },
      "strike": {
        "label": "Strike"
      },
      "heavy": {
        "label": "Heavy"
      },
      "recover": {
        "label": "Recover"
      }
    },
    "coreSkills": {
      "quick1": {
        "label": "Wind Core Lv1"
      },
      "quick2": {
        "label": "Wind Core Lv2"
      },
      "quick3": {
        "label": "Wind Core Lv3"
      },
      "quick1b": {
        "label": "Lightning Core Lv1"
      },
      "quick2b": {
        "label": "Lightning Core Lv2"
      },
      "quick3b": {
        "label": "Lightning Core Lv3"
      },
      "strike1": {
        "label": "Steel Core Lv1"
      },
      "strike2": {
        "label": "Steel Core Lv2"
      },
      "strike3": {
        "label": "Steel Core Lv3"
      },
      "strike1b": {
        "label": "Ice Core Lv1"
      },
      "strike2b": {
        "label": "Ice Core Lv2"
      },
      "strike3b": {
        "label": "Ice Core Lv3"
      },
      "heavy1": {
        "label": "Rock Core Lv1"
      },
      "heavy2": {
        "label": "Rock Core Lv2"
      },
      "heavy3": {
        "label": "Rock Core Lv3"
      },
      "heavy1b": {
        "label": "Fire Core Lv1"
      },
      "heavy2b": {
        "label": "Fire Core Lv2"
      },
      "heavy3b": {
        "label": "Fire Core Lv3"
      },
      "recover1": {
        "label": "Life Core Lv1"
      },
      "recover2": {
        "label": "Life Core Lv2"
      },
      "recover3": {
        "label": "Life Core Lv3"
      },
      "recover1b": {
        "label": "Crystal Core Lv1"
      },
      "recover2b": {
        "label": "Crystal Core Lv2"
      },
      "recover3b": {
        "label": "Crystal Core Lv3"
      }
    },
    "coreActivationSummaries": {
      "knife": {
        "1": "Quick completions can return the used Quick card and grant Haste.",
        "2": "Quick returns more easily, and Quick disruption becomes stronger.",
        "3": "Quick returns much more often. Haste becomes stronger, and failed returns deal damage."
      },
      "sword": {
        "1": "Every 3 Strike completions releases a follow-up blow.",
        "2": "Strike follow-up power increases, and all sigils resist enemy disruption a little more.",
        "3": "Every 2 Strike completions releases a stronger follow-up blow."
      },
      "hammer": {
        "1": "Heavy completion inflicts Stagger, making disruption against the enemy stronger.",
        "2": "Stagger becomes stronger, and Heavy prioritizes casting cards when choosing break targets.",
        "3": "Stagger becomes stronger, and Heavy breaks 1 casting card first, then 1 additional remaining card."
      },
      "heal": {
        "1": "After Recover completes, Vitality restores HP over time and adds to Quick / Strike / Heavy Power.",
        "2": "Recover Heal and Vitality Power improve, and all sigils resist enemy disruption.",
        "3": "Recover Heal, Vitality healing, and attack support improve, with even higher disruption resistance."
      },
      "lightning": {
        "1": "Quick completions engrave Shock stacks; at maximum stacks, Shock bursts for damage.",
        "2": "Quick completions engrave Shock stacks more easily, increasing burst frequency.",
        "3": "Shock burst power increases."
      },
      "ice": {
        "1": "Repeated Strike completions freeze the enemy briefly and leave them fragile for a time.",
        "2": "Fragility becomes stronger.",
        "3": "Freeze triggers more often, and fragility lasts longer."
      },
      "fire": {
        "1": "Heavy completion applies Burn, dealing damage over time.",
        "2": "Damage over time becomes stronger and lightly disrupts enemy casting.",
        "3": "Damage over time and disruption become stronger."
      },
      "barrier": {
        "1": "Recover heals at half value, but Recover cast start creates a Barrier and reflects enemy-card damage.",
        "2": "Barrier durability and reflection improve, and Disruption Taken is reduced while Barrier is active.",
        "3": "Barrier durability and reflection improve, with heavy disruption reduction while Barrier is active."
      }
    },
    "inscriptions": {
      "effects": {
        "knife": "Disruption ×2",
        "lightning": "Shock Stacks +3",
        "sword": "Damage ×1.5",
        "ice": "Freeze Stacks +2",
        "hammer": "Cast Time -40%",
        "fire": "Disruption Taken Reduction 80%",
        "heal": "Healing ×2",
        "barrier": "Barrier ×2"
      }
    },
    "area": {
      "baseAreaLabel": "{base} Survey Zone"
    }
  },
  "ui": {
    "common": {
      "close": "Close",
      "language": "Language",
      "details": "Details",
      "back": "Back",
      "confirm": "Confirm",
      "next": "Next",
      "none": "None",
      "total": "Total",
      "countSuffix": "times",
      "proceedToBattle": "Proceed to Battle",
      "continue": "Continue",
      "endHere": "End Here",
      "toAreaSelect": "To Area Select",
      "toTitle": "To Title"
    },
    "app": {
      "title": "Runeflow",
      "subtitle": "Lightweight prototype / incremental updates / drag-and-drop controls",
      "prototype": "Lightweight Prototype"
    },
    "battleIntro": {
      "type": "Type",
      "heldCores": "Held Cores",
      "clickToStart": "Left-click to begin",
      "tutorialLabel": "Tutorial",
      "typeLabel": "Type:",
      "coreLabel": "Held Cores:",
      "noCore": "None",
      "startHint": "Left-click to begin",
      "tutorial": "Tutorial"
    },
    "mission": {
      "label": "Battle Mission",
      "fallbackTitle": "Short Mission",
      "defaultTitle": "Mission",
      "rewardPrefix": "",
      "rewardRp": "Reaction Slip +{amount}",
      "statusProgress": "Active",
      "statusComplete": "Clear",
      "statusFailed": "Failed",
      "rewardCap": "Reaction Slip Cap",
      "logComplete": "Short Mission Complete: {title}",
      "resultSkipped": "Completed / no finding on defeat",
      "resultCap": "Complete / Reaction Slip cap reached",
      "resultApplied": "Mission finding claimed",
      "resultComplete": "Complete",
      "resultProgress": "{progress}/{target} progress",
      "resultAlready": "Already claimed",
      "resultNotYet": "Not yet complete"
    },
    "battleResult": {
      "resultLabel": "Result",
      "battleLabel": "Battle",
      "summary": {
        "time": "Time",
        "dealt": "Dmg Dealt",
        "taken": "Dmg Taken",
        "heal": "Healing",
        "delay": "Disruption"
      },
      "trackRows": {
        "damage": "Dmg Dealt",
        "delay": "Disruption",
        "addedCards": "Added Cards",
        "lightning": "Lightning Damage",
        "followUp": "Follow-up Damage",
        "freezeBonus": "Fragility Bonus Damage",
        "freezeTime": "Freeze Time",
        "shatter": "Shatter Damage",
        "burnDamage": "Burn Damage",
        "breaks": "Breaks",
        "burnDetonation": "Burn Instant",
        "burnDelay": "Scorch Disruption",
        "barrierGained": "Barrier Gained",
        "barrierBlock": "Barrier Blocked"
      },
      "title": "Battle Result",
      "battle": "Battle",
      "time": "Time"
    },
    "runResult": {
      "title": "Final Survey Result",
      "currentRoute": "Current Survey Route",
      "unknownArea": "Unknown Area",
      "resultCleared": "Survey Complete",
      "resultDefeat": "Survey Failed",
      "resultReturn": "Returned",
      "emptySummaryTitle": "Run Summary",
      "emptySummaryText": "No battles were recorded.",
      "metricLines": {
        "battles": "Battles",
        "time": "Battle Time",
        "damage": "Dmg Dealt",
        "taken": "Dmg Taken",
        "reduced": "Damage Reduced",
        "healing": "Healing",
        "delay": "Disruption Dealt",
        "interruptTaken": "Disrupt",
        "interruptReduced": "Disruption Reduced",
        "draws": "Replenishments",
        "discards": "Discards",
        "rewards": "Findings"
      },
      "contributionSections": {
        "damage": "Damage",
        "control": "Control",
        "recoveryGuard": "Recovery / Guard",
        "special": "Special"
      },
      "contributionRows": {
        "quick": "Quick Damage",
        "strike": "Strike Damage",
        "recover": "Recover Healing",
        "strikeFollowUp": "Follow-up Damage",
        "heavy": "Heavy Damage",
        "hammerShatter": "Shatter Damage",
        "lightningShock": "Lightning Damage",
        "burnDamage": "Burn Damage",
        "burnDetonation": "Burn Instant",
        "fragileBonusDamage": "Fragile Bonus Damage",
        "totalDelay": "Total Disruption",
        "quickDelay": "Quick Disruption",
        "strikeDelay": "Strike Disruption",
        "heavyDelay": "Heavy Disruption",
        "discardJam": "Discard Jam",
        "fireBurnDelay": "Scorch Disruption",
        "iceFreezeTime": "Freeze Time",
        "breakCount": "Breaks",
        "recoverHeal": "Recover Healing",
        "hotHeal": "Vitality Healing",
        "reactiveHot": "Reactive Vitality",
        "barrierBlock": "Barrier Blocked",
        "damageReduced": "Damage Reduced",
        "interruptTaken": "Disrupt",
        "interruptReduced": "Disruption Reduced",
        "knifeBonusDraws": "Wind Bonus Replenishments",
        "knifeReturns": "Wind Returns"
      },
      "trackRows": {
        "damage": "Dmg Dealt",
        "delay": "Disruption",
        "addedCards": "Added Cards",
        "lightning": "Lightning Damage",
        "followUp": "Follow-up Damage",
        "fragileBonus": "Fragility Bonus Damage",
        "freezeTime": "Freeze Time",
        "shatter": "Shatter Damage",
        "burnDamage": "Burn Damage",
        "breakCount": "Breaks",
        "burnDetonation": "Burn Instant",
        "burnDelay": "Scorch Disruption",
        "heal": "Healing",
        "barrierGained": "Barrier Gained",
        "barrierBlock": "Barrier Blocked"
      },
      "record": {
        "cores": "Acquired Cores",
        "indicators": "Final Frequency Balance",
        "training": "Body Conditioning",
        "core": "Acquired Cores",
        "indicator": "Final Frequency Balance",
        "perk": "Body Conditioning"
      },
      "researchBadge": "Research Resources +{earned} / Held {total}",
      "empty": "No battle records yet."
    },
    "rewardHistory": {
      "title": "Findings History",
      "system": "System",
      "empty": ""
    },
    "resultCards": {
      "summary": {
        "dealt": "Dmg Dealt",
        "taken": "Dmg Taken",
        "heavy": "Heavy Completions",
        "interrupt": "Successful Disruptions"
      },
      "detailShow": "Show Details",
      "detailHide": "Hide Details",
      "rows": {
        "quick": "Quick",
        "strike": "Strike",
        "heavy": "Heavy",
        "recover": "Recover",
        "interrupts": "Disruptions Dealt",
        "interrupted": "Disruption Taken",
        "idleGuard": "Idle Guard",
        "discard": "Discard",
        "quickNote": "Quick damage and disruption contribution.",
        "strikeNote": "Strike damage contribution.",
        "heavyNote": "Heavy damage and break contribution.",
        "recoverNote": "Recover healing contribution.",
        "interruptsNote": "Enemy casts delayed by your sigils.",
        "interruptedNote": "Delay received from enemy attacks.",
        "idleGuardNote": "Damage reduced while idle.",
        "discardNote": "Cards sent to the discard zone.",
        "gainedFromRewards": "Gained from Findings",
        "destroyedByEnemy": "Broken by Enemy",
        "recoveredByQuick": "Returned by Wind Core",
        "drawnByCore": "Replenished by Core",
        "discarded": "Discarded"
      },
      "table": {
        "item": "Item",
        "count": "Count",
        "amount": "Amount",
        "note": "Note"
      },
      "totalDamageDealt": "Total Damage Dealt",
      "totalDamageTaken": "Total Damage Taken",
      "heavyCompleted": "Heavy Completions",
      "interruptSuccess": "Successful Disruptions",
      "detailToggle": "Show Details"
    },
    "title": {
      "heading": "Runeflow",
      "start": "Start",
      "howToPlay": "Guide",
      "settings": "Settings",
      "dataManagement": "Data Management",
      "settingsLead": "Adjust volume, language, and save data.",
      "dataManagementLead": "Manage save data and logs.",
      "resetProgress": "Reset Progress",
      "clearLogs": "Clear Logs",
      "resetAll": "Reset All",
      "back": "Back",
      "execute": "Execute",
      "buildNote": "Prototype build",
      "confirmResetProgress": "Reset progress data?",
      "confirmClearLogs": "Clear battle logs?",
      "confirmResetAll": "Delete all progress and logs?",
      "resetProgressDone": "Progress reset.",
      "clearLogsDone": "Logs cleared.",
      "resetAllDone": "All data deleted.",
      "howTo": "How to Play",
      "bgm": "BGM",
      "se": "SE",
      "deleteAll": "Delete All",
      "deleteAllConfirm": "Delete all progress and logs?",
      "resetProgressConfirm": "Reset progress data?",
      "clearLogsConfirm": "Clear battle logs?",
      "startUnlocked": "Start from Area Select",
      "startTutorial": "Start Tutorial",
      "startAreaSelect": "Area Select",
      "saved": "Saved."
    },
    "options": {
      "groupAudio": "Audio",
      "groupDisplay": "Display",
      "masterVolume": "Master Volume",
      "bgmVolume": "BGM Volume",
      "seVolume": "SE Volume",
      "mute": "Mute",
      "muteOn": "ON",
      "muteOff": "OFF",
      "testSe": "Test SE",
      "back": "Back",
      "note": "BGM volume applies immediately to common, battle, and result BGM.",
      "language": "Language",
      "displayScale": "Display Scale",
      "displayScaleNote": "Scales the 960×540 base game frame uniformly.",
      "displayScale100": "960×540 / 100%",
      "displayScale125": "1200×675 / 125%",
      "displayScale150": "1440×810 / 150%",
      "displayScale200": "1920×1080 / 200%",
      "title": "Settings",
      "close": "Close"
    },
    "menu": {
      "areaSelect": "To Area Select",
      "titleReturn": "Return to Title",
      "tuningType": "Tuning Form",
      "tuningHouse": "Tuning House",
      "tuningHouseResourcePrefix": "",
      "journal": "Journal",
      "tutorialReview": "Tutorial",
      "howToPlay": "Guide",
      "toTitle": "Title",
      "howTo": "How to Play",
      "newBadge": "NEW"
    },
    "toolbar": {
      "manualSlow": "Manual Slow",
      "pause": "Pause",
      "resume": "Resume",
      "debugMode": "Debug UI",
      "testMode": "Test Mode",
      "restart": "Restart",
      "areaSelect": "Area Select",
      "titleReturn": "Return to Title",
      "howToPlay": "Guide",
      "confirmTitleReturn": "Leave the current run and return to the title screen?",
      "debugControls": "Debug Controls",
      "title": "Tuning Board",
      "research": "Resources",
      "cores": "Cores",
      "forms": "Forms",
      "journal": "Journal"
    },
    "entities": {
      "enemyTutorial": "Enemy (Tutorial)",
      "player": "Player",
      "playerPreset": "Player ({preset})",
      "enemy": "Enemy",
      "enemyQuickLeft": "Enemy Quick Left: {count}{note}",
      "enemyActionNone": "Enemy Action: None",
      "testDummyName": "Training Dummy (Infinite HP)",
      "trainingDummy": "Training Dummy",
      "enemyTypeFormat": "Enemy ({type})",
      "enemyFormat": "Enemy ({type} / HP {hp})"
    },
    "panels": {
      "log": "Log",
      "indicators": "Frequency Balance",
      "playerInfo": "Player Details",
      "playerStatus": "Player Status",
      "starterConfig": "Starting Setup",
      "internalInfo": "Internal Info",
      "analytics": "Play Logs",
      "progressData": "Progress Data",
      "testLab": "Dummy Test Stage",
      "currentBuild": "Current Build",
      "enemyStatus": "Enemy Status",
      "system": "System"
    },
    "workspace": {
      "history": "Findings",
      "system": "System",
      "historyTitle": "Findings History",
      "systemTitle": "System Log"
    },
    "battle": {
      "handTitle": "Standby",
      "handSlots": "Standby Cards {count}",
      "handSlotsDraw": "Standby Cards {count} (Replenish in {time}s)",
      "drawRemaining": "Replenish in {time}s",
      "discardHint": "Drag here to discard",
      "discardInitial": "Drop to discard",
      "discardReady": "Drop\nDiscard",
      "discardCooling": "Discard",
      "discardReadyWithCooldown": "Drop to discard (CD {time}s)",
      "discardCooldown": "Discard CD {time}s",
      "discardExtendedLabel": "Extended",
      "panels": {
        "indicators": "Frequency Balance",
        "playerInfo": "Player Info"
      },
      "completeTuning": {
        "stop": "Complete Tuning Stop",
        "resume": "Return the Flow",
        "tooltip": "Fixes surrounding mana flow. While stopped, only your operations proceed.",
        "stoppedBadge": "Flow Stopped",
        "button": "Complete Tuning Stop",
        "release": "Return the Flow",
        "badge": "Complete Tuning Stop"
      },
      "thinkAssist": {
        "label": "Thinking Assist",
        "short": "Assist",
        "active": "Slow x{rate}"
      }
    },
    "status": {
      "rows": {
        "powerFlat": "Power +",
        "powerPct": "Power",
        "healFlat": "Healing +",
        "healPct": "Healing %",
        "castAdjust": "Cast Time",
        "interruptFlat": "Disruption +",
        "interruptPct": "Extra Disruption %",
        "maxHpFlat": "Max HP Bonus",
        "damageDealt": "Dmg Dealt",
        "damageTaken": "Dmg Taken",
        "idleDamageTaken": "Damage Taken While Idle",
        "castingDamageTaken": "Damage Taken While Casting",
        "interruptTakenFlat": "Disruption Taken (Flat)",
        "interruptTakenPct": "Disruption Taken (%)",
        "drawInterval": "Replenish",
        "castGuard": "Cast Guard",
        "selectedCore": "Selected Cores",
        "acquiredRewards": "Acquired Findings",
        "coreNumeric": "Core Values",
        "coreSpecial": "Core Findings"
      },
      "empty": "No active modifiers."
    },
    "starter": {
      "preset": "Tuning Form",
      "initialHp": "Initial HP",
      "handSize": "Standby Card Count",
      "playerSlots": "Player Slots",
      "initialIndicator": "{track} Initial Frequency",
      "apply": "Apply Start Setup",
      "startArea": "Go to Survey Select with Setup",
      "reset": "Reset to Default",
      "custom": "Custom",
      "note": "Choose a starting form for this survey.",
      "logApplied": "Applied starter setup: HP {hp} / Standby {hand} / Slots {slots}",
      "logPresetSelected": "Tuning form selected: {name}",
      "title": "Starting Setup",
      "subtitle": "Choose a setup for this survey.",
      "slots": "Active Slots",
      "startBattle": "Start Battle"
    },
    "internal": {
      "naturalDecay": "Natural Decay: {value} / sec",
      "nextDraw": "Next Replenishment: {timer}s / Interval {interval}s",
      "virtualDeck": "Frequency Balance: {count}",
      "discardPile": "Discarded Cards: {count}",
      "nextCard": "Next: {card}",
      "areaCount": "Areas: {count}"
    },
    "analytics": {
      "runs": "Runs: {count}",
      "battles": "Battles: {count}",
      "picks": "Finding Picks",
      "current": "Current Run: {id}",
      "currentNone": "Current Run: None",
      "export": "Export Logs",
      "clear": "Clear Logs",
      "help": "Saved after each battle and finding choice. Export JSON for analysis.",
      "exportDone": "Logs exported",
      "clearDone": "Logs cleared",
      "clearConfirm": "Delete all saved logs?",
      "rerolls": "Reanalysis Count",
      "skips": "Passes",
      "rewards": "Findings"
    },
    "meta": {
      "tutorialState": "Tutorial: {state}",
      "tutorialCleared": "Cleared",
      "tutorialNotCleared": "Not Cleared",
      "stats": "Runs {runs} / Wins {wins}",
      "lead": "Core Progress Data (Source of Truth)",
      "help": "Progress data is saved in <span class=\"test-tag\">localStorage</span>. Core finding availability refers to the <span class=\"test-tag\">core progress data</span> below as the source of truth. You can directly edit how far each core is unlocked by level.",
      "unlockLv": "Unlock Lv",
      "bestStage": "Best {stage}",
      "areaCleared": "Cleared",
      "apply": "Apply Progress",
      "markTutorial": "Mark Tutorial Cleared",
      "save": "Save",
      "reload": "Reload",
      "reset": "Reset",
      "reach": "Reached {stage}",
      "reachUnlock": "Reached {stage} (Unlock Lv{level})",
      "logSetCoreLevel": "Set {theme} core progress to Lv{level}",
      "logApplyArea": "Applied progress for {theme}: reached {stage}",
      "logTutorialCleared": "Tutorial progress marked as cleared",
      "logSaved": "Progress data saved",
      "logReloaded": "Progress data reloaded",
      "logReset": "Progress data reset"
    },
    "test": {
      "applyBuild": "Apply Build",
      "resetMetrics": "Reset Metrics",
      "indicatorLabel": "{track} Frequency",
      "policyRewards": "Policy Findings",
      "rewardIds": "Finding IDs",
      "rewardPlaceholder": "Example:\ndmg_strike_p15\ncombo_quick_to_strike\nlegend_inscription_plus1\ntrack_threshold_quick_replenish\ntrack_threshold_heavy_cast",
      "rewardResultEmpty": "No finding IDs",
      "rewardResultApplied": "Applied: {count}",
      "rewardResultUnknown": "Unknown IDs: {ids}",
      "rewardResultSkipped": "Skipped direct apply: {ids}",
      "coreGroup": "{track} Core",
      "dummyShort": "Dummy",
      "metrics": {
        "elapsed": "Elapsed Time",
        "totalDamage": "Total Damage",
        "avgDps": "Average DPS",
        "perAction": "Per Action",
        "actionCount": "Action Count",
        "hitCount": "Damage Hits"
      },
      "breakdown": {
        "title": "Breakdown",
        "damage": "Damage",
        "ratio": "Ratio",
        "actions": "Casts",
        "avg": "Avg",
        "none": "No damage yet"
      },
      "sources": {
        "shock": "Shock",
        "burn": "Burn Total",
        "burnTick": "Burn Tick",
        "burnDetonate": "Burn Instant",
        "burnHeavyBonus": "Burn Bonus",
        "strikeFollowup": "Follow-up",
        "hammerShatter": "Shatter",
        "iceBonus": "Fragile Bonus",
        "fireBonus": "Fire Bonus",
        "other": "Other"
      },
      "note": "Internal check panel.",
      "logApplied": "Applied test build",
      "result": "Result",
      "battle": "Battle",
      "rewards": "Findings",
      "drawInterval": "Replenish",
      "openHud": "Open HUD",
      "closeHud": "Close HUD"
    },
    "combat": {
      "slotTitlePlayer": "Cast Slot {slot}",
      "slotTitleEnemy": "Enemy Slot {slot}",
      "activeLabel": "Casting",
      "reserveLabel": "Reserve",
      "activeEmptyLock": "Lock {time}s",
      "activeEmptyWobble": "Wobble {time}s",
      "activeEmptyFreeze": "Freeze {time}s",
      "activeEmptyIdle": "Idle",
      "reserveHintPlayer": "Drag to move",
      "reserveHintEnemy": "Queued",
      "reserveEmpty": "No Reserve",
      "handCast": "Cast {time}s",
      "handPower": "Power {value}",
      "handHeal": "Heal {value}",
      "handBarrier": "Barrier {value}",
      "interruptBudget": "Disruption Buildup {value}/{max}s",
      "wobbleBadge": "! Wobble",
      "badges": {
        "preset": "🧬 {name}",
        "presetStandard": "🧭 Standard",
        "presetGladiator": "⛓ Post-cast Lock -50%",
        "presetSorcerer": "✦ Attack Complete: Other Cast -0.25s",
        "presetPriest": "✝ 4 normal finding choices",
        "freeze": "❄ Freeze {time}s",
        "freezeStacks": "🧊 Freeze {value}/{max}",
        "freezeDamageTaken": "❄ Fragile {time}s",
        "guard": "✨ Guard {time}s",
        "barrier": "🛡 Barrier",
        "regen": "💚 Vitality {time}s",
        "shock": "⚡ Shock {value}/4",
        "burn": "🔥 Burn {time}s",
        "scorch": "♨ Scorch {time}s",
        "stagger": "🪨 Stagger {time}s",
        "idle": "⏸ Idle",
        "casting": "⏳ Casting",
        "knife": "🌀 Wind {value}/{max}",
        "knifeTempo": "🌀 Tempo",
        "sword": "🔲 Steel {value}/{max}",
        "breakMomentumCharge": "🪨 Next Attack Boost",
        "combo": "🔗 {label} {time}s",
        "strikeDamageTaken": "⚔ 🛡 Strike Cast",
        "heavyInterruptTaken": "🔨 ✋ Heavy Cast",
        "recoverDamageTaken": "💚 🛡 Recover Cast",
        "recoverInterruptTaken": "💚 ✋ Recover Cast",
        "recoverCast": "💚 ⏱ Recover Cast",
        "activeDamageTaken": "⚠ Current Damage Taken",
        "activeInterruptTaken": "⚠ Current Disruption Taken",
        "castingDamageTaken": "🛡 Cast Guard",
        "idleReduction": "🛡 Idle Guard",
        "idleDamageTaken": "🛡 Idle Guard",
        "discardDamageDealt": "💥 Discard CD",
        "discardDamageTaken": "🛡 Discard CD",
        "discardCast": "⏱ Discard CD",
        "discardInterrupt": "💫 Discard CD",
        "discardInterruptTaken": "✋ Discard CD",
        "nextCast": "🎯 Next Cast",
        "nextInterruptTaken": "🎯 Next Cast",
        "nextDamageDealt": "🎯 Next Attack",
        "nextDamageTaken": "🎯 Next Damage Taken",
        "nextAttackInterruptGiven": "🎯 Next Attack",
        "nextDrawTime": "🃏 Replenish Haste",
        "nextDrawCount": "🃏 Replenish Boost",
        "prayer": "✝ Prayer {value}/3",
        "slotBreakGuard": "🛡 Heavy Guard {value}"
      },
      "enemyState": {
        "freeze": "❄ Freeze {time}s",
        "freezeStacks": "🧊 Freeze {value}/{max}",
        "shock": "⚡ Shock {value}/4",
        "burn": "🔥 Burn {time}s",
        "scorch": "♨ Scorch {time}s",
        "regen": "💚 Vitality {time}s",
        "barrier": "🛡 Barrier",
        "stagger": "🪨 Stagger {time}s",
        "idleReduction": "🛡 Idle Guard",
        "burstTelegraph": "⚠ Burst Warning {time}s"
      },
      "castReductionBadge": "Cast -{value}%",
      "damageReductionBadge": "Damage Taken ↓{value}%",
      "interruptReductionBadge": "Disruption Taken ↓{value}%",
      "nextDrawTime": "🃏 Replenish Haste",
      "nextDrawCount": "🃏 Replenish +{value}",
      "quickReturned": "Wind Return",
      "knife": "Wind",
      "sword": "Steel",
      "hammer": "Rock",
      "lightning": "Lightning",
      "ice": "Ice",
      "fire": "Fire",
      "heal": "Life",
      "barrier": "Crystal",
      "slotBreakGuard": "Heavy Guard",
      "postCastLock": "No Post-Cast Lock",
      "discardCd": "Discard"
    },
    "areaHub": {
      "home": {
        "tutorialTitle": "Tutorial",
        "tutorialDesc": "Review how to handle the tuning board before entering the field.",
        "tutorialStateTodo": "Not Reviewed",
        "tutorialStateDone": "Reviewed",
        "tutorialNote": "A short practical check before the first survey.",
        "baseTitle": "Survey-Zone Investigations",
        "baseDesc": "Investigate lands where earthvein bias appears as visible magical ecology.",
        "baseAvailable": "Available",
        "baseNote": "Synchronize with primary core creatures to obtain core traces.",
        "masteryTitle": "Danger-Zone Surveys",
        "masteryDesc": "Review prior records and survey zones with dangerous core creatures.",
        "masteryAvailable": "Available",
        "masteryNote": "Unlocked through survey-zone records and Tuning House permission.",
        "presetDesc": "Choose a tuning form before beginning a survey.",
        "presetState": "Unlocked",
        "presetNote": "Forms change the initial flow of the tuning board.",
        "openBase": "Open Survey Zones",
        "openMastery": "Open Danger Zones",
        "openPreset": "Open Tuning Forms",
        "startTutorial": "Review the Tuning Board"
      },
      "tutorial": {
        "title": "Tutorial",
        "lead": "A short practical review before field survey. Learn the four basic sigils and the flow of casting, reserve, and replenishment.",
        "guidedChainTitle": "Basic Handling Review",
        "guidedChainDesc": "Practice Strike, Quick, Heavy, Recover, and basic slot operation.",
        "guidedChainState": "Available",
        "guidedChainNote": "Recommended before the first survey.",
        "guidedChainAction": "Begin Review",
        "metaLabel": "Training Survey"
      },
      "surveyGuide": {
        "button": "Survey Plan",
        "title": "Review Survey Plan",
        "lead": "Where should I start?\nI should begin with the casting style that felt easiest to use.",
        "coreTitle": "Choose a Core",
        "coreLead": "If I want to build around {track}, which core should I investigate?",
        "rethink": "Rethink",
        "close": "Close",
        "targetBadge": "✓ Next Site",
        "activeBanner": "Survey Plan: {core} → {region}",
        "tracks": {
          "quick": { "label": "Quick", "desc": "Good at disruption" },
          "strike": { "label": "Strike", "desc": "Stable and easy to use" },
          "heavy": { "label": "Heavy", "desc": "Can break enemy casts" },
          "recover": { "label": "Recover", "desc": "Good for longer fights" }
        },
        "cores": {
          "knife": "Quick may return to hand.\nThe next card you cast becomes a little faster.",
          "lightning": "Repeated Quick triggers extra damage.",
          "sword": "Repeated Strike triggers follow-up attacks.",
          "ice": "Repeated Strike freezes the enemy.\nAfter freezing, the enemy takes more damage for a short time.",
          "hammer": "Heavy inflicts Stagger.\nFor a short time, your disruption against the enemy increases.",
          "fire": "Heavy inflicts Burn.\nFor a short time, the enemy takes damage over time.",
          "heal": "Recover grants Vitality.\nFor a short time, you recover over time and Quick / Strike / Heavy Power increases.",
          "barrier": "Recover grants Barrier.\nWhile the barrier is active, part of damage taken is reflected."
        }
      },
      "unlockNotice": {
        "openTuningType": "Open Tuning Forms",
        "openTuningHouse": "Open Tuning House"
      },
      "researchLab": {
        "title": "Research Resources",
        "description": "Resources organized from survey records and reaction traces. Used to advance tuning research.",
        "points": "Research Resources {points}",
        "locked": {
          "base7": "Unlocked after clearing any 7 -3 survey-zone investigation.",
          "mastery1": "Unlocked after clearing any danger-zone survey.",
          "mastery3": "Unlocked after clearing all danger-zone surveys.",
          "lockedResearch": "Locked Research",
          "buyCost": "Spend {cost}"
        },
        "items": {
          "rp_cap": {
            "title": "Reaction Slip Capacity",
            "desc": "Increase the number of Reaction Slips you can hold during a survey by 1."
          },
          "initial_rp": {
            "title": "Starting Reaction Slip",
            "desc": "Start each survey with +1 Reaction Slip."
          },
          "initial_deck_boost": {
            "title": "Initial Frequency Balance",
            "desc": "At survey start, increase one chosen spell line's Frequency by 1."
          },
          "x3_offer_plus": {
            "title": "x -3 Findings Candidate +1",
            "desc": "Add one candidate slot to findings after clearing x -3."
          },
          "x3_free_reroll": {
            "title": "x -3 Free Reanalysis",
            "desc": "The first reanalysis on each x -3 findings screen costs no Reaction Slip."
          },
          "reward_hold": {
            "title": "Finding Hold",
            "desc": "Carry one finding candidate to the next findings screen."
          },
          "core_condition_minus1": {
            "title": "Core Sync Requirement -1",
            "desc": "For one chosen spell line at survey start, set core sync requirements to 6 / 10 / 14."
          },
          "initial_core_select": {
            "title": "Initial Core Selection",
            "desc": "Choose one acquired Lv1 core to activate at survey start."
          },
          "complete_tuning_theory": {
            "title": "Complete Tuning Theory",
            "desc": "Dangerous research that fixes mana flow in place. Acquiring it changes the ending."
          }
        }
      },
      "researchPrep": {
        "skip": "Skip",
        "initialDeckBoost": {
          "title": "Frequency Balance Adjustment",
          "body": "Choose one spell line to strengthen at the start of this survey (Frequency +{amount}).",
          "choice": "Frequency +{amount}",
          "skipDesc": "Do not adjust the frequency balance this time."
        },
        "coreConditionMinus1": {
          "title": "Core Sync Requirement -1",
          "body": "For this survey only, the selected spell line's core sync requirements become 6 / 10 / 14 instead of 7 / 11 / 15.",
          "choice": "{track} core sync requirement -1",
          "skipDesc": "Do not reduce requirements this time."
        },
        "initialCoreSelect": {
          "title": "Initial Core Selection",
          "body": "Choose one acquired Lv1 core to activate at the start of this survey.",
          "skipDesc": "Do not activate an initial core this time."
        }
      },
      "coreInfo": {
        "generic": "Core Trace",
        "coreName": "{type} Core",
        "firstGuidance": {
          "lines": [
            "You synchronized with your first core creature.",
            "A core trace now remains in the crystal core.",
            "",
            "Defeating core creatures in other survey zones will add more traces.",
            "The more cores you gather, the more ways the tuning board can be handled."
          ]
        },
        "acquire": {
          "titleClaimed": "Core Unlocked",
          "titleActivated": "Core Trace Activated",
          "titleActive": "Core Trace Already Active",
          "stateActivated": "This survey activates {core}.",
          "stateClaimed": "Obtained",
          "effectTitle": "Synchronized Effect",
          "inscriptionTitle": "{branch} Inscription",
          "inscriptionLine": "The first matching standby card is protected by an inscription.",
          "effectPrefix": "Effect:",
          "futureLead": "Claimed core information can activate in later surveys when conditions are met.",
          "firstTitleFallback": "First Core Trace",
          "effectRows": {
            "knifeQuickReturn": "Quick return chance: {chance}.",
            "knifeQuickHasteGrant": "Grants Haste on Quick completion.",
            "knifeQuickHaste": "Haste: next card Cast Time {haste}.",
            "knifeQuickReturnFailDamage": "Failed Quick return: deal {damage} damage.",
            "swordFollowupThreshold": "Repeated Strike completions release a follow-up blow.",
            "swordFollowupDamage": "Follow-up damage increases.",
            "swordOpeningFollowup": "The opening Strike gains an additional follow-up.",
            "hammerStagger": "Inflicts Stagger on Heavy completion for {duration}. Stagger: Disruption against enemy +{stagger}pt.",
            "hammerBreakPriorityPlusRandom": "Heavy breaks 1 casting card first, then 1 additional remaining card.",
            "hammerBreakPriorityCasting": "Heavy prioritizes casting cards when choosing break targets.",
            "fireBurnOnHeavy": "Applies Burn on Heavy completion.",
            "fireBurnRecoverOnHeavy": "Against Burning: Heavy triggers remaining Burn damage before reapplying Burn.",
            "fireBurnTick": "Burn: {damage} damage every {interval}.",
            "fireBurnTickScorch": "Burn: {damage} damage every {interval}; applies Scorch for 4.0s.",
            "fireScorchTick": "Scorch: every 2.0s, disrupts the cast closest to completion by {delay}.",
            "fireBurningHeavyBonus": "Heavy against a burning enemy gains bonus effect.",
            "iceFreezeOnStrike": "Adds Freeze stacks on Strike completion.",
            "iceFreezeFragile": "Freeze also leaves the enemy fragile.",
            "iceFragileBonus": "Damage dealt to fragile enemies increases.",
            "lightningShockOnQuick": "Adds Shock stacks on Quick completion.",
            "lightningShockBurst": "At max stacks, Shock bursts for damage.",
            "lightningShockBonusStack": "Shock stack capacity increases.",
            "healRegenOnRecover": "Grants Vitality on Recover completion.",
            "healRegenTick": "Vitality: heal {rate} every 1.0s.",
            "barrierRecoverStart": "Recover cast start: gain Barrier.",
            "barrierAmountMultiplier": "Barrier: pre-penalty Recover Heal ×{value}.",
            "barrierInterruptReduction": "While Barrier is active: Disruption Taken is reduced."
          }
        }
      },
      "storyModal": {
        "phase": {
          "epilogue": "Epilogue",
          "system": "Feature Unlock",
          "milestone": "Story Progress"
        },
        "completeTuningConfirm": {
          "topline": "Branch Confirmation",
          "title": "Complete Tuning Theory",
          "body": [
            "This research will affect the ending.",
            "",
            "Complete Tuning Theory may affect not only dangerous stagnation,",
            "but also the natural accumulation and bias of each land.",
            "",
            "Proceed with this research?"
          ],
          "cancel": "Cancel",
          "confirm": "Proceed with Research"
        }
      },
      "mastery": {
        "title": "Danger-Zone Surveys",
        "lead": "Review prior records and the traces left in your crystal core before entering a danger zone.",
        "empty": "No danger-zone surveys are available yet.",
        "stateLocked": "Locked",
        "stateAvailable": "Available",
        "stateCleared": "Cleared",
        "structureLabel": "Structure",
        "requirementsLabel": "Required Traces",
        "stageBundle": "7 stages + danger-zone core creature",
        "requirementSummary": "{current}/{required} core traces",
        "requirementLine": "{track}: {current}/{required}",
        "pendingImpl": "Preparation in progress.",
        "entries": {
          "gladiator": {
            "title": "Valga, the Iron Shell",
            "desc": "A danger-zone survey under iron-shell pressure.",
            "flavor": "A thick shell and heavy pressure make slow mistakes costly."
          },
          "sorcerer": {
            "title": "Mirazel of Tangled Sigils",
            "desc": "A danger-zone survey through tangled sigil flow.",
            "flavor": "Its tangled casts make calm reading more important than speed alone."
          },
          "priest": {
            "title": "Sephira of Tree Crystal",
            "desc": "A danger-zone survey against life-crystal recovery.",
            "flavor": "Its layered recovery rewards steady pressure and careful timing."
          }
        },
        "locked": "Locked",
        "unlockHint": "Clear more survey-zone investigations and gather core traces.",
        "entryStateReady": "Ready",
        "entryStateLocked": "Locked",
        "start": "Begin Survey",
        "requirements": "Required Core Traces",
        "cleared": "Cleared"
      },
      "preset": {
        "current": "Current Form",
        "stateLocked": "Locked",
        "stateAvailable": "Available",
        "stateSelected": "Selected",
        "selectHint": "Select this tuning form.",
        "unlockSuffix": "available after danger-zone survey",
        "hiddenDetailsPlaceholder": "Details are hidden until the form is unlocked.",
        "unlockConditionLabel": "Unlock Condition",
        "summaryStats": "HP {hp} / Standby {hand} / Slots {slots} / Q{quick} S{strike} H{heavy} R{recover}",
        "entries": {
          "standard": {
            "desc": "A balanced form for reading the basic flow of battle.",
            "summary": "HP {hp} / Standby {hand} / Slots {slots}"
          },
          "gladiator": {
            "desc": "Uses Valga's iron-shell engraved line.",
            "summary": "• Body Training: each completed card raises a run-long stat.\n  Q=Cast Time -0.2% / S=Disruption Taken Reduction 0.4% / H=Damage +1.0% / R=Heavy Power +0.5%\n• Post-cast Lock -50%\n• Casting Damage Taken Reduction 15%\n• Discard CD +2s"
          },
          "sorcerer": {
            "desc": "Uses Mirazel's tangled-sigil engraved line.",
            "summary": "• Thought Acceleration: when an attack card completes, reduce your longest remaining cast by 0.25s.\n• Idle Damage Taken Reduction 18%\n• Discard CD -2s"
          },
          "priest": {
            "desc": "Uses Sephira's tree-crystal engraved line.",
            "summary": "• Prayer: normal findings offer 4 choices."
          }
        },
        "title": "Tuning Forms",
        "lead": "Choose a form to adjust the tuning board before a survey.",
        "locked": "Locked",
        "select": "Select",
        "selected": "Selected",
        "start": "Start with This Form",
        "none": "No Form",
        "summary": "HP {hp} / Standby {hand} / Slots {slots}"
      },
      "baseRegion": {
        "title": "Survey-Zone Investigations",
        "lead": "Choose a land where earthvein bias has surfaced as magical ecology.",
        "typeLabel": "Type",
        "typeValue": "{type}",
        "best": "Best",
        "bestLabel": "Best Record",
        "coreUnlock": "Core Trace Unlock",
        "coreLabel": "Core Synchronization",
        "goalTitle": "Survey Goal",
        "goalText": "Clear survey-zone investigations and synchronize with core creatures.",
        "coreAcquireLabel": "Core Trace",
        "usageLabel": "Enemy Use",
        "nextGoalLabel": "Next Goal",
        "goalShortLabel": "Goal",
        "goalCompleteShort": "Complete",
        "nextGoalValue": "Sync at {stage}",
        "nextGoalComplete": "Cleared",
        "coreBossLabel": "Core Sync",
        "coreBossDefeated": "Primary core creature defeated",
        "coreBossOpen": "Primary core creature available",
        "actionLabel": "Action",
        "stateLabel": "State",
        "start": "Begin Investigation",
        "empty": "No survey zones are available yet.",
        "stateNew": "New",
        "stateProgress": "In Progress",
        "stateCleared": "Cleared",
        "usageCard": {
          "quick": "Quick",
          "strike": "Strike",
          "heavy": "Heavy",
          "recover": "Recover"
        },
        "usageLevel": {
          "low": "Low",
          "mid": "Mid",
          "high": "High"
        },
        "regions": {
          "knife": {
            "title": "Windcall Plateau",
            "desc": "A broad highland where wind gathers into sharp, quick flows."
          },
          "sword": {
            "title": "Steel Cave",
            "desc": "A cave where dense steel-like reactions settle in the stone."
          },
          "hammer": {
            "title": "Rockwall Gorge",
            "desc": "A gorge shaped by heavy rock reactions and compressed flow."
          },
          "heal": {
            "title": "Sprouting Forest",
            "desc": "A forest where life reactions gather around new growth."
          },
          "fire": {
            "title": "Sunfire Mountainside",
            "desc": "A sun-scorched slope where heat and fire reactions build near the surface."
          },
          "ice": {
            "title": "Frozen Hollow",
            "desc": "A hollow where cold stagnation hardens into ice-bound traces."
          },
          "lightning": {
            "title": "Thunderclap Hills",
            "desc": "Rolling hills where sudden lightning reactions flash through the air."
          },
          "barrier": {
            "title": "Crystal Lakeshore",
            "desc": "A quiet lakeshore where crystal reactions collect in still water."
          }
        },
        "tutorialOnly": "Review the tuning board before entering a survey zone.",
        "stateLocked": "Locked",
        "stateReady": "Ready",
        "core": "Core Trace",
        "recommended": "Recommended"
      }
    },
    "indicator": {
      "help": "Higher frequencies make matching sigils appear more often."
    },
    "playInfo": {
      "note": "Use the summary by default, and open details only when you need the combined values.",
      "groups": {
        "indicator": "Frequency Balance",
        "attack": "Offense",
        "defense": "Defense",
        "conditional": "Conditional Effects",
        "special": "Special",
        "core": "Core Build",
        "always": "Always Active",
        "pending": "Pending One-Shot",
        "combo": "Combo Effects",
        "rewards": "Acquired Findings",
        "unique": "Core Unique Effects",
        "legend": "Legend Effects",
        "none": "No Effects"
      },
      "rows": {
        "damageDealt": "Dmg Dealt",
        "baseInterrupt": "Base Disruption",
        "quickInterrupt": "Quick Disruption Time",
        "strikeInterrupt": "Strike Disruption",
        "heavyCast": "Heavy Cast Time",
        "regen": "Vitality",
        "damageTaken": "Dmg Taken",
        "idleDamageTaken": "Damage Taken While Idle",
        "castingDamageTaken": "Damage Taken While Casting",
        "recoverDamageTaken": "Damage Taken While Recovering",
        "interruptTakenFlat": "Disruption Taken (Flat)",
        "interruptTakenPct": "Disruption Taken (%)",
        "maxHpFlat": "Max HP Bonus",
        "castAdjust": "Cast Adjustment",
        "castGuard": "Cast Guard",
        "drawInterval": "Replenish",
        "discardDraw": "Replenish on Discard",
        "nextDrawAfterDiscard": "Next Replenish Time after Discard",
        "nextCastAfterDiscard": "Next Cast-Started Card Cast Time after Discard",
        "nextInterruptAfterDiscard": "Next Cast-Started Card Disruption Taken after Discard",
        "discardCd": "Discard",
        "discardCdDamageTaken": "Damage Taken During Discard CD",
        "discardCdDamageDealt": "Damage Dealt During Discard CD",
        "discardCdCastTime": "Cast Time During Discard CD",
        "discardCdInterrupt": "Disruption Time During Discard CD",
        "discardCdInterruptTaken": "Disruption Taken During Discard CD",
        "coreSelection": "Selected Cores",
        "coreExpand": "Core Expansion",
        "coreSpecial": "Core Findings",
        "composition": "Frequency Balance",
        "damage": "Damage",
        "defense": "Defense",
        "cast": "Cast",
        "interrupt": "Disruption",
        "draw": "Replenishment",
        "discard": "Discard",
        "special": "Special",
        "core": "Core",
        "legend": "Legend"
      },
      "blocks": {
        "permanent": "Permanent",
        "conditional": "Conditional",
        "pending": "Pending",
        "combo": "Combo",
        "core": "Core",
        "acquired": "Acquired",
        "coreUnique": "Core Unique",
        "legend": "Legend",
        "preset": "Tuning Form",
        "none": "None",
        "condition": "Condition",
        "effect": "Effect",
        "source": "Source",
        "value": "Value",
        "currentValues": "Current Values",
        "trackBonuses": "Line Bonuses",
        "baseValues": "Global / Base Values",
        "pendingAfterDiscard": "On Discard",
        "pendingNext": "Current Pending",
        "pendingOther": "Other Pending",
        "activeCoreEffects": "Active Core Effects"
      },
      "detailRows": {
        "quickCompleteNextDrawInterval": "Quick Completion: Next Replenishment",
        "discardBonusDraw": "Discard Bonus Replenishment",
        "afterDiscardNextDrawInterval": "After Discard: Next Replenishment",
        "afterDiscardNextCastPct": "After Discard: Next Cast Time %",
        "afterDiscardNextInterruptTakenPct": "After Discard: Next Disruption Taken %",
        "afterDiscardNextDamageDealtPct": "After Discard Next Damage Dealt %",
        "afterDiscardNextDamageTakenPct": "After Discard Next Damage Taken %",
        "afterDiscardNextAttackInterruptGivenPct": "After Discard: Next Attack Disruption %",
        "afterDiscardJamDelayBase": "After Discard: Jam Delay Base",
        "pendingNextDrawCount": "Pending Next Replenishment Count",
        "pendingNextDrawInterval": "Pending Replenish",
        "pendingNextCastTimeFlat": "Pending Next Cast Time",
        "pendingNextCastTimePct": "Pending Next Cast Time %",
        "pendingNextInterruptTakenFlat": "Pending Next Disruption Taken",
        "pendingNextInterruptTakenPct": "Pending Next Disruption Taken %",
        "pendingNextDamageDealtPct": "Pending Next Damage Dealt %",
        "pendingNextDamageTakenPct": "Pending Next Damage Taken %",
        "pendingNextAttackInterruptGivenPct": "Pending Next Attack Disruption Given %",
        "quickToStrikePower": "Quick → Strike Damage Dealt",
        "quickToStrikeCast": "Quick → Strike Cast Time",
        "quickToStrikeInterrupt": "Quick→Strike Disruption",
        "strikeToHeavyCast": "Strike → Heavy Cast Time",
        "strikeToHeavyInterruptTaken": "Strike→Heavy Disruption Taken",
        "strikeToHeavyPower": "Strike → Heavy Damage Dealt",
        "heavyToRecoverHeal": "Heavy→Recover Healing",
        "heavyToRecoverDamageTaken": "Heavy → Recover Damage Taken While Casting",
        "heavyToRecoverCast": "Heavy → Recover Cast Time",
        "recoverToQuickNextDrawIntervalFlat": "Recover → Quick Next Replenishment",
        "recoverToQuickHeal": "Recover→Quick Healing",
        "recoverToQuickInterrupt": "Recover→Quick Disruption",
        "selectedCores": "Selected Cores",
        "awakenCount": "Forced Activations",
        "expandedTracks": "Additional Core Lines",
        "slotBreakGuard": "Slot Break Guard",
        "acquiredReward": "Acquired Finding",
        "knifeQuickRecycleChance": "Wind Quick Return Chance",
        "knifeQuickTempoHaste": "Wind Quick Tempo Haste",
        "knifeQuickDrawEvery": "Wind Quick Replenish Every",
        "lightningShockMaxStacks": "Lightning Shock Max Stacks",
        "lightningShockBurstBaseDamage": "Lightning Shock Burst Base Damage",
        "lightningShockBonusChance": "Lightning Shock Bonus Chance",
        "lightningShockBurstBonus": "Lightning Shock Burst Bonus",
        "swordStrikeFollowupThreshold": "Steel Strike Follow-up Threshold",
        "swordStrikeFollowupPower": "Steel Strike Follow-up Power",
        "swordOpeningFollowup": "Steel Opening Follow-up",
        "iceFreezeDuration": "Ice Freeze Duration",
        "iceFragileDuration": "Ice Fragile Duration",
        "iceFragileDamageTaken": "Ice Fragile Damage Taken",
        "iceFreezeMaxStacks": "Ice Freeze Max Stacks",
        "hammerBreakMode": "Rock Break Mode",
        "hammerStagger": "Rock Stagger",
        "flameBurnTickDamage": "Fire Burn Damage / Tick",
        "flameBurningHeavyBonus": "Fire Burning Heavy Bonus",
        "flameBurnTickDelay": "Flame: Scorch Disruption",
        "flameBurnTickInterval": "Flame Burn Tick Interval",
        "flameBurnDuration": "Flame Burn Duration",
        "flameBurnDps": "Fire Burn DPS",
        "flameBurnMaxStacks": "Flame Burn Max Stacks",
        "healHotPerSec": "Life Vitality Per Sec",
        "healHotDuration": "Life Vitality Duration",
        "barrierDurabilityMult": "Barrier Durability Mult",
        "barrierDurabilityFlat": "Barrier Durability Flat",
        "barrierRecoverPenalty": "Barrier Recover Penalty",
        "damageDealt": "Dmg Dealt",
        "damageTaken": "Dmg Taken",
        "finalDamageTaken": "Final Damage Taken",
        "currentMaxHp": "Max HP",
        "maxHpFlat": "Max HP Flat",
        "allInterruptFlat": "All Disruption Flat",
        "allInterruptPct": "All Disrupt %",
        "allInterruptTakenFlat": "Disrupt",
        "allInterruptTakenPct": "Disrupt",
        "allCastTimeFlat": "Cast",
        "allCastTimePct": "Cast",
        "drawIntervalFlat": "Replenish Mod",
        "drawInterval": "Replenish",
        "postCastLockPct": "Post Cast Lock %",
        "discardCd": "Discard",
        "interruptGuardOpen": "Disruption Guard Open",
        "currentPreset": "Current Tuning Form",
        "presetStartStats": "Tuning Form Start Stats",
        "presetTrait": "Tuning Form Trait"
      },
      "tracks": {
        "quick": "Quick",
        "strike": "Strike",
        "heavy": "Heavy",
        "recover": "Recover",
        "all": "All"
      },
      "conditions": {
        "strike": "While Casting Strike",
        "heavy": "While Casting Heavy",
        "recover": "While Casting Recover",
        "casting": "While Casting",
        "idle": "Idle",
        "discard_cd": "During Discard CD",
        "strike_casting": "While Casting Strike",
        "always": "Always",
        "whileCasting": "While Casting",
        "whileIdle": "While Idle",
        "afterDiscard": "After Discard",
        "duringDiscardCooldown": "During Discard CD",
        "combo": "Combo",
        "core": "Core",
        "legend": "Legend"
      },
      "stats": {
        "powerFlat": "Power +",
        "powerPct": "Power",
        "healFlat": "Healing +",
        "healPct": "Heal",
        "interruptFlat": "Disruption +",
        "interruptPct": "Disrupt %",
        "interruptTakenFlat": "Disrupt Flat",
        "interruptTakenPct": "Disrupt %",
        "castTimeFlat": "Cast Time",
        "castTimePct": "Cast Time %",
        "damageDealt": "Dmg Dealt",
        "damageTaken": "Dmg Taken",
        "currentMaxHp": "Max HP",
        "maxHpFlat": "Max HP +",
        "allInterruptFlat": "All Disruption +",
        "allInterruptPct": "All Disrupt %",
        "allInterruptTakenFlat": "Disrupt",
        "allInterruptTakenPct": "Disrupt",
        "allCastTimeFlat": "Cast",
        "allCastTimePct": "Cast",
        "drawInterval": "Replenish",
        "postCastLockPct": "Post-Cast Lock %",
        "discardCd": "Discard",
        "interruptGuardOpen": "Disruption Guard Open",
        "currentPreset": "Current Tuning Form",
        "presetStartStats": "Tuning Form Start Stats",
        "presetTrait": "Tuning Form Trait",
        "castTime": "Cast Time",
        "healing": "Healing",
        "interrupt": "Disruption",
        "interruptTaken": "Disrupt",
        "discardCooldown": "Discard",
        "maxHp": "Max HP"
      },
      "templates": {
        "quickDrawEvery": "Every {count} Quick completions: Replenish +{draw}",
        "seconds": "{value}s",
        "multiplier": "{value}x",
        "trackStat": "{track}: {stat}",
        "conditionStat": "{condition} {stat}",
        "coreTrackStat": "{track}: {stat}"
      },
      "values": {
        "breakModeRandomOccupied": "Break Mode Random Occupied",
        "breakModePriorityCasting": "Break Mode Priority Casting",
        "breakModePriorityPlusRandom": "Break Mode Priority Plus Random",
        "breakModeCardPriority": "Break Mode Card Priority",
        "swordOpeningNextStrike": "Steel Opening Next Strike",
        "breakModeWobble": "Break Mode Wobble",
        "breakModeDestroyAll": "Break Mode Destroy All"
      },
      "exact": {
        "permanent": "Permanent",
        "conditional": "Conditional",
        "oneShotPending": "One Shot Pending",
        "combo": "Combo",
        "coreBuild": "Core Build",
        "noEffects": "No Effects",
        "selectedCores": "Selected Cores",
        "awakenCount": "Forced Activations",
        "expandedTracks": "Additional Core",
        "drawInterval": "Replenish",
        "drawCount": "Replenishments",
        "discardCooldown": "Discard Cooldown",
        "discardCount": "Discards",
        "rewardPicks": "Finding Picks",
        "rewardActions": "Finding Actions",
        "rerollCount": "Reanalysis Count",
        "skipCount": "Pass Count",
        "rp": "Reaction Slips",
        "hand": "Standby Cards",
        "deck": "Frequency Balance",
        "deckCount": "Frequency",
        "coreUnique": "Core Unique",
        "inscription": "Inscription",
        "postCastLock": "Post-Cast Lock"
      },
      "special": {
        "discardCd": "Discard",
        "corePowerFlat": "Core Power Flat",
        "corePowerPct": "Core Power %",
        "coreHealFlat": "Core Heal Flat",
        "coreHealPct": "Core Heal %",
        "coreInterruptTakenPct": "Core Disrupt",
        "allInterruptFlat": "All Disruption Flat",
        "allInterruptPct": "All Disrupt %",
        "allInterruptTakenFlat": "Disrupt",
        "allInterruptTakenPct": "Disrupt",
        "castStartInterruptGuard": "Cast Start Disruption Guard",
        "postCastLockPct": "Post Cast Lock %",
        "allCastTimeFlat": "Cast",
        "allCastTimePct": "Cast",
        "powerFlatSuffix": "Power",
        "powerPctSuffix": "Power",
        "healFlatSuffix": "Heal",
        "healPctSuffix": "Heal",
        "interruptFlatSuffix": "Disruption Flat Suffix",
        "interruptPctSuffix": "Disruption % Suffix",
        "interruptTakenFlatSuffix": "Disrupt Flat Suffix",
        "interruptTakenPctSuffix": "Disrupt % Suffix",
        "castTimeFlatSuffix": "Cast Time Flat Suffix",
        "castTimePctSuffix": "Cast Time % Suffix",
        "track": "Line",
        "castTime": "Cast Time",
        "interruptReductionWhileCasting": "Disruption Reduction While Casting",
        "corePrefix": "Cores",
        "draw": "Replenishment",
        "drawInterval": "Replenish",
        "reward": "Findings",
        "rewardHistory": "Findings History",
        "rp": "Reaction Slip",
        "reroll": "Reanalysis",
        "deck": "Frequency",
        "hand": "Standby Cards",
        "interrupt": "Disruption"
      },
      "normalize": {
        "afterTrackNextDrawInterval": "After Line: Next Replenishment",
        "quickReturnChance": "Quick Return Chance",
        "bonusDrawFromQuickUses": "Bonus Replenishment from Quick Uses",
        "strikeHitCount": "Strike Completion Count",
        "damageTakenWhileFrozen": "Damage Taken While Frozen"
      },
      "normalizeTokens": {
        "interruptTaken": "Disrupt",
        "damageTaken": "Dmg Taken",
        "powerFlat": "Power +",
        "powerPct": "Power",
        "healFlat": "Healing +",
        "healPct": "Healing %",
        "drawInterval": "Replenish",
        "drawIntervalFlat": "Replenish",
        "coreAwakening": "Forced Activation"
      },
      "indicatorConditional": {
        "inactiveTracks": "No matching spell lines.",
        "bandOffense": "{count} line(s) → Damage Dealt {damage} / Disruption Taken Reduction {disruption}",
        "bandTempo": "{count} line(s) → Cast Time {cast} / Replenishment Interval {replenish}",
        "inactiveTotal": "Total frequency condition inactive.",
        "lowTierDouble": "Doubled at low total frequency.",
        "lowTier": "{threshold} or less",
        "lowOffense": "Lean Offence active.",
        "lowTempo": "Lean Cycle active."
      },
      "generated": {
        "seconds": "{value}s",
        "times": "{value} times",
        "slotBreakGuardLeft": "Heavy Guard available",
        "slotBreakGuardSpent": "Heavy Guard spent",
        "slotBreakGuardZero": "0 times",
        "slotBreakGuardEachBattle": "Once each battle",
        "strikeCastingShort": "While Casting Strike",
        "inscriptionTarget": "Inscription target: {target}",
        "trackThresholdNextDraw": "Next replenishment shortened by {value}s",
        "trackThresholdPower": "Power{value}",
        "trackThresholdCastTime": "Cast Time{value}",
        "trackThresholdHealing": "Healing{value}",
        "trackThresholdInactive": "Frequency plan inactive",
        "trackThresholdActive": "Frequency plan active",
        "cardUseCount": "{card} {count} times",
        "runTrackCountSuffix": "times"
      }
    },
    "rewardText": {
      "tracks": {
        "quick": "Quick",
        "strike": "Strike",
        "heavy": "Heavy",
        "recover": "Recover",
        "all": "All",
        "special": "Special",
        "choose_any": "Any One Line",
        "none": "",
        "attack": "Attack Cards"
      },
      "targets": {
        "all": "All",
        "casting": "While Casting",
        "idle": "While Idle",
        "recover": "Recover",
        "discard_cd": "During Discard CD",
        "next_after_discard": "After Discard: Next Card",
        "discard": "Discard",
        "self": "Self",
        "system": "System",
        "any": "Any One Line",
        "fixed": "Final",
        "strike_casting": "While Casting Strike",
        "heavy_casting": "While Casting Heavy"
      },
      "headings": {
        "heading_indicator_gain": "Frequency Gain",
        "heading_indicator_convert": "Frequency Conversion",
        "heading_power_up": "Power",
        "heading_heal_up": "Healing",
        "heading_damage_up": "Dmg Dealt",
        "heading_damage_reduction": "Dmg Taken",
        "heading_interrupt_up": "Disruption",
        "heading_interrupt_resist": "Disruption Taken",
        "heading_cast_speed": "Cast Time",
        "heading_draw_boost": "Replenishment",
        "heading_discard_boost": "Discard Boost",
        "heading_cast_guard": "Cast Guard",
        "heading_max_hp_up": "Max HP Up",
        "heading_core_awaken": "Forced Activation",
        "heading_core_expand": "Core Expansion",
        "heading_core_upgrade": "Core Upgrade",
        "heading_special": "Special",
        "indicator": "Frequency Shift",
        "power": "Power",
        "heal": "Healing",
        "damage": "Dmg Dealt",
        "defense": "Dmg Taken",
        "cast": "Cast Time",
        "interrupt": "Disruption",
        "draw": "Replenishment",
        "discard": "Discard Support",
        "combo": "Flow Trace",
        "core": "Core Trace",
        "special": "Special",
        "legend": "Legend",
        "threshold": "Frequency Plan",
        "inscription": "Inscription"
      }
    },
    "rewardEffect": {
      "powerLabel": "Power",
      "healLabel": "Healing",
      "damageLabel": "Dmg Dealt",
      "damageTakenLabel": "Dmg Taken",
      "baseInterruptLabel": "Base Disruption",
      "interruptTimeLabel": "Disruption Time",
      "interruptTakenTimeLabel": "Disruption Taken Time",
      "interruptLabel": "Disruption",
      "interruptTakenLabel": "Disruption Taken",
      "interruptTakenWhileCastingLabel": "Disruption Taken While Casting",
      "interruptDuringDiscardCdLabel": "During Discard CD: Disruption",
      "interruptTakenDuringDiscardCdLabel": "During Discard CD: Disruption Taken",
      "allCastTimeLabel": "Cast",
      "castTimeLabel": "Cast Time",
      "nextCardCastAfterDiscardLabel": "After Discard: Next Card Cast",
      "castTimeDuringDiscardCdLabel": "During Discard CD: Cast Time",
      "quickCompleteNextDrawIntervalLabel": "After Quick Completion: Replenishment",
      "onDiscardNextDrawIntervalLabel": "On Discard: Next Replenishment",
      "comboArrow": "→",
      "comboQuickHitPrefix": "After a Quick hit, if the next card to begin casting within {duration} is ",
      "comboStrikeHitPrefix": "After a Strike hit, if the next card to begin casting within {duration} is ",
      "comboHeavyHitPrefix": "After a Heavy hit, if the next card to begin casting within {duration} is ",
      "comboRecoverCompletePrefix": "After Recover completes, if the next card to begin casting within {duration} is ",
      "comboStartedWithin": "",
      "damageTakenWhileCastingLabel": "Damage Taken While Casting",
      "drawLabel": "Replenishment",
      "drawIntervalLabel": "Replenish",
      "postCastLockLabel": "Post-Cast Lock",
      "drawOnDiscardLabel": "On Discard: Replenish",
      "discardCdLabel": "Discard",
      "onDiscardNextCardInterruptTakenLabel": "After Discard: Next Card Disruption Taken",
      "interruptImmunePrefix": "Negate disruption for",
      "interruptImmuneSuffix": "after cast start",
      "maxHpLabel": "Max HP",
      "coreAwakenEffect": "Force a core to activate without meeting its frequency requirement.",
      "coreExpandEffect": "Obtain one additional available core trace at Lv1.",
      "coreLevelUpEffect": "Raise one owned core trace by 1 level."
    },
    "coreAbility": {
      "trackPowerPct": "{track} Power {value}",
      "recoverHealPct": "Recover Heal {value}",
      "trackInterruptPct": "{track} Extra Disruption {value}",
      "trackPowerFlat": "{track} Power {value}",
      "recoverHealFlat": "Recover Heal {value}",
      "allInterruptTakenPct": "Disruption Taken Reduction {value}",
      "quickReturnChance": "Quick return chance {value}",
      "quickTempoHaste": "Haste: next card Cast Time {value}",
      "quickReturnFailDamage": "Failed Quick return: deal {value} damage",
      "quickStreakDrawThreshold": "Every {value} Quick completions: Replenish +1",
      "strikeFollowupThreshold": "Every {value} Strike completions: trigger follow-up",
      "strikeFollowupDamageMultiplier": "Strike follow-up damage ×{value}",
      "strikeFollowupInitialReady": "Opening follow-up ready",
      "heavyStagger": "Inflicts Stagger on Heavy completion for {time}. Stagger: Disruption against enemy +{value}pt",
      "heavyBreakPriorityCasting": "Heavy prioritizes casting cards when choosing break targets",
      "heavyBreakPriorityPlusRandom": "Heavy breaks 1 casting card first, then 1 additional remaining card",
      "burnOnHeavy": "Applies Burn on Heavy completion",
      "burnRecoverOnHeavy": "Against Burning: Heavy triggers remaining Burn damage before reapplying Burn",
      "burnMaxStacks": "Burn max stacks {value}",
      "burnPerSecond": "Burn Damage {value}/s",
      "burnTickDamage": "Burn Damage {value}/tick",
      "burningHeavyBonusDamage": "Heavy against a burning enemy deals {value} damage",
      "burnDetonationBonus": "Burn instant damage {value}",
      "burnTickInterval": "Burn tick interval {value}s",
      "burnTickDelay": "Scorch: disrupts the cast closest to completion by {value}s every 2.0s",
      "burnDuration": "Burn duration {value}s",
      "freezeOnStrike": "Adds Freeze stacks on Strike completion",
      "freezeThreshold": "Freeze threshold {value}",
      "freezeDuration": "Freeze duration {value}s",
      "fragileDuration": "Fragility duration {value}s",
      "fragileDamageBonus": "Damage to Fragile enemies {value}",
      "shockOnQuick": "Adds Shock stacks on Quick completion",
      "shockMaxStacks": "Shock max stacks {value}",
      "shockExplodeDamage": "Shock burst damage {value}",
      "shockBonusStackChance": "Bonus Shock stack chance {value}",
      "regenOnRecover": "Grants Vitality on Recover completion",
      "regenRate": "Vitality healing {value}/s",
      "regenDuration": "Vitality duration {value}s",
      "recoverBarrier": "Recover cast start: gain Barrier",
      "barrierAmountMultiplier": "Barrier: pre-penalty Recover Heal ×{value}",
      "barrierAmountFlat": "Barrier durability +{value}",
      "barrierInterruptReduction": "While Barrier is active: Disruption Taken Reduction {value}",
      "vitalityAttackPower": "While Vitality is active: Quick / Strike / Heavy Power {value}",
      "barrierReflectRate": "Barrier reflection rate +{value}pt",
      "barrierReflectFlat": "Fixed reflection +{value}",
      "quickReturn": "Quick return {chance}%",
      "quickExtraInterrupt": "Quick Extra Disruption +{value}pt",
      "quickEvery4Draw": "Every 4 Quick completions: Replenish +1",
      "strikeFollowup": "Strike follow-up every {threshold} completions",
      "strikeFollowupDamage": "Follow-up damage {value}%",
      "strikeInterruptResist": "Disruption Taken Reduction {value}%",
      "heavyBreak": "Heavy break target priority: casting cards",
      "heavyDoubleBreak": "Heavy breaks up to 2 cards",
      "heavyPower": "Heavy Power {value}",
      "healRegen": "Vitality healing {value}/s",
      "healInterruptResist": "Disruption Taken Reduction {value}%",
      "lightningShock": "Adds Shock stacks on Quick completion",
      "lightningBurst": "Shock burst damage {value}%",
      "iceFreeze": "Adds Freeze stacks on Strike completion",
      "iceFragile": "Fragile: Damage Taken +{value}%",
      "fireBurn": "Applies Burn on Heavy completion",
      "fireBurnTick": "Burn {damage} damage / {interval}; applies Scorch for 4.0s",
      "barrierCreate": "Recover cast start: gain Barrier",
      "barrierAmount": "Barrier durability ×{value}",
      "barrierInterrupt": "While Barrier is active: Disruption Taken Reduction {value}%"
    },
    "rewardTypes": {
      "indicator_add": "Frequency Gain",
      "indicator_shift": "Frequency Shift",
      "power_add": "Power",
      "heal_add": "Healing",
      "damage_percent": "Dmg Dealt",
      "interrupt_flat_mod": "Disruption",
      "interrupt_mul_mod": "Disruption Multiplier",
      "interrupt_guard_open": "Opening Disruption Guard",
      "interrupt_base_add": "Base Disruption",
      "cast_time_mul": "Cast Time Multiplier",
      "draw_interval_flat": "Replenishment",
      "post_cast_lock_mul": "Post-Cast Lock Multiplier",
      "damage_taken_mul": "Dmg Taken",
      "discard_bonus_draw": "Discard Replenishment",
      "discard_cd_flat": "Discard",
      "damage_dealt_mul": "Dmg Dealt",
      "indicator_band_offense": "Balance Offence",
      "indicator_band_tempo": "Balance Cycle",
      "indicator_total_offense": "Lean Offence",
      "indicator_total_tempo": "Lean Cycle",
      "core_level_up": "Core Upgrade",
      "core_expand": "Core Expansion",
      "core_awaken": "Forced Activation",
      "max_hp_add": "Max HP Up",
      "stable_composite": "Steady Form",
      "common": "Common Finding",
      "rare": "Rare Finding",
      "unique": "Unique Finding",
      "legend": "Legend Finding",
      "core": "Core Finding",
      "core_special": "Core Finding",
      "other": "Finding"
    },
    "rewardSystem": {
      "coreAwakenPrompt": "Force a core to activate without meeting its frequency requirement.",
      "coreExpandPrompt": "Choose an additional core to activate from an active line.",
      "coreLevelPrompt": "Choose one active core and raise its level by 1.",
      "coreActivationTitle": "Core Activation",
      "coreActivationPrompt": "Choose a core to activate from a line that meets its frequency requirement.",
      "coreUpgradeTitle": "Core Upgrade",
      "coreUpgradePrompt": "Choose one active core and raise its level by 1.",
      "coreExpansionTitle": "Core Expansion",
      "coreExpansionPrompt": "Choose an additional core to activate from an active line.",
      "forcedActivationTitle": "Forced Activation",
      "forcedActivationPrompt": "Force a core to activate without meeting its frequency requirement.",
      "coreActivationMeta": "{track} line / Lv{level} activation",
      "coreUpgradeMeta": "Current Lv{current} → Lv{next}",
      "coreExpansionMeta": "{track} line / additional activation",
      "forcedActivationMeta": "Requirement unmet / forced activation",
      "coreChoiceSpecTitle": "Effect",
      "coreTrack": "{track} Core",
      "coreTrackLv1": "{track} line / Lv1 activation",
      "coreExpandTrack": "{track} line / additional activation",
      "indicatorAddAnyPrompt": "Choose one spell line to raise.",
      "indicatorShiftDownPrompt": "First, choose the spell line to lower.",
      "indicatorShiftUpPrompt": "Lowering: {track}. Next, choose the spell line to raise.",
      "indicatorReforgeUpPrompt": "First, choose the spell line to raise.",
      "indicatorReforgeDownPrompt": "Raising: {track}. Next, choose the spell line to lower."
    },
    "flowRunSummary": {
      "top": {
        "battles": "Battles",
        "time": "Time",
        "dealt": "Dmg Dealt",
        "taken": "Dmg Taken"
      },
      "lines": {
        "result": "Result",
        "area": "Areas",
        "preset": "Tuning Form",
        "interrupts": "Disruptions",
        "discards": "Discards",
        "healing": "Healing",
        "draws": "Replenishments",
        "rewards": "Findings",
        "indicators": "Frequencies",
        "cores": "Cores",
        "training": "Training"
      }
    },
    "finalGate": {
      "label": "Great Confluence Survey",
      "desc": "Survey the Great Confluence and attempt alignment with the confluence crystal.",
      "note": "The final area reached by aligning the three danger-zone engraved lines.",
      "action": "Start Survey"
    },
    "flowScene": {
      "roles": {
        "extraBoss": "Danger-Zone Core Creature",
        "finalBoss": "Confluence Crystal Reaction Body"
      },
      "runSummary": {
        "defeatBody": "The survey ended in defeat. Review the records and prepare again.",
        "defeatChoiceDesc": "Return to Area Select.",
        "returnBody": "You returned from the survey. Review the records before choosing the next destination.",
        "returnChoiceDesc": "Return to Area Select.",
        "clearBody": "The survey has been completed. Review the final records.",
        "clearChoiceDesc": "Return to Area Select."
      },
      "battleMeta": {
        "masteryExtraBoss": "Danger-Zone Core Creature",
        "finalGateExtraBoss": "Confluence Crystal Reaction Body"
      },
      "rewardPhase": "Findings Analysis",
      "stageClear": "Stage Clear",
      "battleStart": "Battle Start",
      "areaSelect": "Area Select",
      "returnHub": "Return to Survey Hub",
      "coreSync": "Core Synchronization",
      "result": "Result"
    },
    "battleText": {
      "barrierReason": {
        "broken": "Barrier broken",
        "expired": "Barrier faded"
      },
      "actorLabel": {
        "player": "Player",
        "enemy": "Enemy"
      },
      "comboSource": {
        "trigger": "Flow Trace"
      },
      "comboText": {
        "quickToStrike": "Quick → Strike",
        "strikeToHeavy": "Strike → Heavy",
        "heavyToRecover": "Heavy → Recover",
        "recoverToQuick": "Recover → Quick",
        "default": "Flow Trace"
      },
      "encounterLabel": {
        "tutorial": "Tutorial",
        "extraBoss": "Danger-Zone Core Creature",
        "coreBoss": "Core Sync",
        "miniBoss": "Minor Creature",
        "battle": "Battle"
      },
      "stageInfo": {
        "testMode": "{mode} / {dummy}",
        "tutorial": "{area} / Battle {battle}",
        "normal": "{area} / Stage {stage}{role} / Battle {battle} / {totalLabel} {totalBattle}",
        "stageBattleCompact": "Stage {stage}-{battle}"
      },
      "intro": {
        "tutorial": "Battle {battle} {area}",
        "normal": "{stage}-{battle} {area} {encounter}"
      },
      "coreBadge": {
        "default": "CORE",
        "choice": "Core Choice",
        "unlocked": "Core Synchronization",
        "levelUp": "Core Upgrade",
        "awaken": "Forced Activation",
        "extend": "Core Expansion",
        "reward": "Core Finding"
      },
      "presentation": {
        "battleEndWin": "Battle Complete",
        "barrierBreak": "Barrier Break",
        "destroyAllSlots": "All enemy sigils broken",
        "destroyCards": "Enemy sigil broken",
        "shockExplodeLabel": "Shock Burst",
        "shockExplodeText": "Lightning reaction burst",
        "shockStacks": "⚡{current}/{max}",
        "freezeStacks": "🧊{current}/{max}",
        "freezeTriggered": "🧊Freeze!",
        "burnStacks": "🔥Burn",
        "hotPerSec": "💚{value}/s",
        "hotTick": "💚{value}",
        "burnTick": "🔥{value}",
        "staggerApply": "🪨 Stagger",
        "freezeDuration": "❄{value}s",
        "barrierValue": "🛡{value}",
        "barrierReflect": "↩{value}",
        "quickReturned": "Quick returned",
        "slotBreakGuardConsumed": "Heavy Nullified",
        "heavyDoubleBreak": "Double Break",
        "heavyBreak": "Break",
        "quickCap": "Quick return cap reached",
        "quickInterrupt": "Disruption!",
        "prayerBadge": "Prayer",
        "gladiatorCastLine": "🏋 Cast {cast} / Disruption Taken {disruption}",
        "gladiatorDamageLine": "🏋 Damage Dealt {damage} / Heavy {heavy}"
      },
      "statusLabel": {
        "barrierApply": "Barrier",
        "shockApply": "Shock",
        "freezeApply": "Freeze",
        "burnApply": "Burn",
        "hotApply": "Vitality",
        "staggerApply": "Stagger",
        "default": "Status"
      },
      "damageSource": {
        "fireBurningHeavyBonus": "Burning Heavy Bonus",
        "hammerShatter": "Shatter",
        "strikeFollowup": "Follow-up",
        "quick": "Quick",
        "strike": "Strike",
        "heavy": "Heavy",
        "burn": "Burn",
        "lightning": "Shock Burst",
        "knifeReturnFailDamage": "Windcut",
        "barrierReflect": "Crystal Reflection"
      },
      "rewardKind": {
        "indicator": "Frequency Gain",
        "trim": "Compression",
        "attack": "Attack",
        "defense": "Defense",
        "core": "Core",
        "special": "Special"
      },
      "handSpecial": {
        "quick": "Disruption +15%",
        "heavy": "Break"
      },
      "legacyTerm": {
        "start": "Start",
        "hand": "Standby",
        "slotStem": "Slot"
      },
      "legacyLog": {
        "saveProgress": "Progress saved.",
        "reloadProgress": "Progress loaded.",
        "resetProgress": "Progress reset.",
        "tutorialCleared": "Tuning board review cleared.",
        "applyStarter": "Starter setup applied.",
        "coreProgressSet": "Core progress set.",
        "areaProgressApplied": "Area progress applied.",
        "battleColon": "$1:",
        "remaining": "{value} left",
        "slot": "Slot {index}",
        "levelObtained": "Lv{level} obtained",
        "seconds": "{value}s"
      }
    },
    "rewardUi": {
      "enemy": "Enemy",
      "defaultReward": "Finding",
      "heldBadge": "Held",
      "holdToggleTitle": "Hold this candidate",
      "rarity": {
        "common": "Common",
        "rare": "Rare",
        "unique": "Unique",
        "legend": "Legend",
        "core": "Core",
        "core_special": "Core",
        "core_echo": "Echo",
        "core_ascension": "✦Asc.",
        "other": "Other"
      },
      "unit": {
        "seconds": "s",
        "secondsShort": "s"
      }
    },
    "flow": {
      "skip": "Continue As Is",
      "defaultTitle": "Battle Findings",
      "defaultText": "Analyze the afterglow in the crystal core and choose one temporary tuning.",
      "skipToReroll": "Pass (+1 Reaction Slip)",
      "rerollUse": "Reanalyze",
      "rerollFree": "Free Reanalysis 1/1",
      "rerollUseWithRemaining": "Reanalyze (left {current}/{cap})",
      "rerollFreeDesc": "Free reanalysis from the x-3 finding; candidates {count}",
      "rerollPointFull": "Reaction Slips {current}/{cap}: full",
      "thinkSlowPenalty": "Thinking Assist Penalty",
      "thinkSlowBlocked": "Thinking Assist Disabled",
      "thinkSlowActive": "Thinking Assist x{rate}",
      "tutorialRewardTitle": "Tutorial Findings",
      "tutorialRewardText": "Choose 1 normal finding. Unique findings and heavy stage findings are not available yet.",
      "tutorialCompleteTitle": "Tutorial Complete",
      "tutorialCompleteText": "You cleared the tuning board review. Head into survey zones and aim for your first core trace.",
      "goAreaSelectCore": "Move to an area that matches the core trace you want to pursue.",
      "goAreaSelectAnother": "Move to another area.",
      "firstCoreGuidanceContinueDesc": "Keep pushing through the current survey zone.",
      "firstCoreGuidanceAreaSelectDesc": "End the survey and review the summary.",
      "nextStage": "Next Stage",
      "nextEnemy": "Next Enemy",
      "chooseNextDestination": "Choose the next destination.",
      "areaUnlockFallback": "New survey area opened.",
      "areaUnlockTitle": "New Survey Opened",
      "areaUnlockText": "New survey records are now available.",
      "areaCoreAcquireActivateTitle": "Core Trace Obtained",
      "areaCoreAcquireActivateText": "The core trace has been obtained and activated.",
      "areaCoreActivateTitle": "Core Trace Activated",
      "areaCoreActivateText": "The acquired core trace has been activated.",
      "areaCoreAlreadyActiveTitle": "Core Trace Already Active",
      "areaCoreAlreadyActiveText": "This core trace is already active.",
      "areaClearedSuffix": "Cleared",
      "areaClearTitle": "Survey Zone Cleared",
      "areaClearText": "The survey-zone investigation is complete.",
      "areaSelectTitle": "Area Select",
      "areaSelectTutorialOnly": "Review the tuning board first.",
      "areaSelectLead": "Choose the next survey destination.",
      "tutorialArea": "Tutorial",
      "hub": "Survey Hub",
      "best": "Best",
      "coreUnlock": "Core Trace",
      "baseBurstIntroTitle": "Burst Actions and Battle Missions",
      "baseBurstIntroText": "From Survey Zones onward, two new battle elements are added.\n\n◆ Burst Actions\nEnemies sometimes raise several sigils in a short window as a Burst Action.\nRead the flow, disrupt dangerous casts, and create an opening.\n\n◆ Battle Missions\nEach battle may show a small mission.\nComplete its condition and win to leave a Reaction Slip.\nReaction Slips can be used to reanalyze finding candidates.",
      "baseBurstIntroChoice": "Understood",
      "baseBurstIntroChoiceDesc": "Proceed to survey-zone investigation.",
      "coreRewardTitleSingle": "Core Finding",
      "coreRewardTitleMulti": "Core Findings",
      "coreRewardTextSingle": "A core finding has appeared from the synchronized trace.",
      "coreRewardTextMulti": "Choose one core finding from the synchronized traces.",
      "stageRewardTitle": "Stage Findings",
      "chooseUpgradeTitle": "Choose a Finding",
      "rewardLead": "Choose 1 normal finding. If you meet the frequency condition, a core finding will appear next.",
      "synergyBiasLead": "Findings are slightly biased toward your current frequency balance.",
      "growBuildLead": "Grow the flow you want to read and shape.",
      "rerollPointDesc": "Reaction Slips are left by passing findings or completing battle missions.",
      "rerollUseDesc": "Spend 1 Reaction Slip to reanalyze the current candidates.",
      "rerollUnavailable": "No Reaction Slips available.",
      "coreBranchSub": "Choose a core branch.",
      "coreEffectsSub": "Choose how this core trace develops.",
      "battleHeaderTutorial": "Tutorial",
      "battleHeaderStage": "Stage {stage}",
      "summary": "Summary"
    },
    "screens": {
      "areaSelect": {
        "title": "Area Select",
        "subtitle": "Choose a survey destination."
      },
      "tuningHouse": {
        "title": "Tuning House",
        "subtitle": "A support base for tuning board maintenance, core analysis, and tuning research."
      },
      "tuningType": {
        "title": "Tuning Form",
        "subtitle": "Choose the tuning form for this survey."
      },
      "journal": {
        "title": "Journal",
        "subtitle": "Review field records and reactions organized at the Tuning House.",
        "empty": "No journal entries yet.",
        "listTitle": "Records"
      },
      "howToPlay": {
        "title": "How to Play"
      },
      "settings": {
        "title": "Settings",
        "subtitle": "Adjust audio and display settings."
      },
      "dataManagement": {
        "title": "Data Management",
        "subtitle": "Manage saved progress and logs."
      }
    }
  },
  "help": {
    "subtitle": "Choose a topic to review.",
    "footnote": "You can reopen the Guide at any time.",
    "manualSections": [
      {
        "id": "basics",
        "label": "Basic Handling",
        "title": "Basic Handling",
        "lead": "Place sigil cards from the standby row, complete casts, and defeat the enemy.",
        "blocks": [
          {
            "title": "Battle Flow",
            "items": [
              "Drag a sigil card from the standby row to an active slot to start casting.",
              "When casting completes, effects such as attacks, healing, and disruption activate.",
              "Reduce enemy HP to 0 to win. If player HP reaches 0, you lose."
            ]
          },
          {
            "title": "What to Watch",
            "items": [
              "The enemy is in the upper center; the player is in the lower center.",
              "Your standby cards are shown at the bottom of the screen.",
              "The right side shows your frequency balance and current modifiers."
            ]
          }
        ],
        "note": "At first, focus on placing sigil cards and completing casts."
      },
      {
        "id": "cards",
        "label": "Spell Types",
        "title": "Spell Types",
        "lead": "Use the 4 basic spells to build a flow of attack, disruption, and recovery.",
        "blocks": [
          {
            "title": "Quick",
            "items": [
              "Its power is low, but its short cast makes it important for delaying enemy casts."
            ]
          },
          {
            "title": "Strike",
            "items": [
              "A stable and easy-to-use attacker."
            ]
          },
          {
            "title": "Heavy",
            "items": [
              "High power, and can break enemy casting or reserved sigils.",
              "Powerful, but its long cast makes it vulnerable to disruption."
            ]
          },
          {
            "title": "Recover",
            "items": [
              "A defensive action that restores HP.",
              "It does not attack, but helps you restore HP and continue the fight."
            ]
          }
        ],
        "note": "Rather than relying on one type, build a flow that fits the enemy and your findings."
      },
      {
        "id": "casting",
        "label": "Casting, Disruption, and Damage Taken",
        "title": "Casting, Disruption, and Damage Taken",
        "lead": "Sigil cards start casting in active slots and activate when the cast completes.",
        "blocks": [
          {
            "title": "Casting and Disruption",
            "items": [
              "If you are hit while casting, you take damage and cast completion may be delayed.",
              "This delay is called disruption.",
              "Disruption has a cap, so one sigil cannot be delayed forever."
            ]
          },
          {
            "title": "How Percentage Effects Stack",
            "items": [
              "Percentage effects such as cast-time reduction, disruption reduction, and damage reduction are not simply added together.",
              "Whether they are the same type or different types, each additional effect has a gentler impact.",
              "Example: Damage Taken Reduction 20%, Damage Taken Reduction 10%, and Idle Damage Taken Reduction 30% do not simply total 60%; the actual reduction is about 50%."
            ]
          }
        ],
        "note": "Deciding whether to act first, disrupt the enemy, or create an opening for a big move is the core of battle."
      },
      {
        "id": "reserve",
        "label": "Reserve, Discard, and Replenish",
        "title": "Reserve Slots, Discard, and Replenish",
        "lead": "Even while casting, you can place sigil cards into reserve slots.",
        "blocks": [
          {
            "title": "Reserve Slots",
            "items": [
              "When the casting card completes, the reserved card automatically moves into casting.",
              "This lets you prepare your next action early and stabilizes the standby row."
            ]
          },
          {
            "title": "Discard and Replenish",
            "items": [
              "Send unwanted cards to the discard zone on the right.",
              "Discarding has a cooldown.",
              "The replenishment gauge shows how long until the next card appears."
            ]
          }
        ],
        "note": "If your standby row is full when replenishment arrives, you cannot receive the new card. Use reserve slots and discard unwanted cards to keep the flow open."
      },
      {
        "id": "rewards",
        "label": "Findings, Reaction Slips, and Missions",
        "title": "Findings, Reaction Slips, and Missions",
        "lead": "After a victory, analyze the crystal-core afterglow and choose one finding for this survey.",
        "blocks": [
          {
            "title": "Choosing Findings",
            "items": [
              "After a victory during a survey, choose one finding candidate.",
              "Findings can affect sigil power, damage taken, cast speed, replenishment timing, and more."
            ]
          },
          {
            "title": "Reanalysis, Passing, and Missions",
            "items": [
              "Reanalyze to read the current finding candidates again.",
              "Pass without fixing a temporary tuning to leave 1 Reaction Slip.",
              "Complete battle missions to leave additional Reaction Slips."
            ]
          }
        ],
        "note": "Findings work best when they match the survey zone and the flow you want to grow."
      },
      {
        "id": "growth",
        "label": "Core Traces and Survey Areas",
        "title": "Core Traces and Survey Areas",
        "lead": "Frequencies and core traces decide how your tuning board develops during a survey.",
        "blocks": [
          {
            "title": "Cores",
            "items": [
              "Each basic spell line has corresponding core traces.",
              "Increasing frequencies gradually opens the corresponding core traces.",
              "Obtaining cores greatly changes sigil performance and playstyle."
            ]
          },
          {
            "title": "Survey Areas",
            "items": [
              "Choose which survey zone to investigate from Area Select.",
              "Survey-zone investigations teach the basics of each spell line.",
              "As the survey progresses, areas requiring more combined strategies are unlocked."
            ]
          }
        ],
        "note": "Details for locked areas can be checked in Area Select as you progress."
      },
      {
        "id": "settings",
        "label": "Settings and Data Management",
        "title": "Settings and Data Management",
        "lead": "Volume and save data can be adjusted from the title screen.",
        "blocks": [
          {
            "title": "Settings",
            "items": [
              "You can adjust BGM and SE volume."
            ]
          },
          {
            "title": "Data Management",
            "items": [
              "You can reset progress data, clear logs, or delete everything.",
              "Delete actions are not executed until you press the confirmation button."
            ]
          }
        ],
        "note": "Delete All cannot be undone, so use it carefully."
      }
    ]
  },
  "missions": {
    "short": {
      "quick_complete_8": {
        "title": "Complete Quick 8 times"
      },
      "interrupt_budget_cap_1": {
        "title": "Reach the disruption cap once"
      },
      "strike_complete_6": {
        "title": "Complete Strike 6 times"
      },
      "strike_clean_complete_3": {
        "title": "Complete Strike 3 times without receiving disruption"
      },
      "heavy_complete_3": {
        "title": "Complete Heavy 3 times"
      },
      "enemy_cast_break_2": {
        "title": "Break enemy casts 2 times"
      },
      "recover_complete_5": {
        "title": "Complete Recover 5 times"
      },
      "recover_actual_heal_25": {
        "title": "Restore at least 25 HP with Recover"
      },
      "win_hp_half": {
        "title": "Win with at least 50% HP"
      },
      "all_card_types_2_each": {
        "title": "Complete each of the 4 spell types at least 2 times"
      },
      "discard_3_win": {
        "title": "Win after discarding at least 3 times"
      }
    }
  }
});

  global.RUNEFLOW_TEXTS = Object.assign({}, global.RUNEFLOW_TEXTS, { en: textEn });
  global.RUNEFLOW_TEXT_EN = textEn;
})(window);

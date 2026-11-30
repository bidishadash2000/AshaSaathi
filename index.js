// ASHA Saathi: entry point.
// Every module is loaded here, in order, because several of them register tap handlers and
// interface text as they load. boot comes last: it wires the page and draws the first screen.
import "./strings";
import "./config";
import "./state";
import "./dom";
import "./dates";
import "./values";
import "./parser";
import "./extract";
import "./icons";
import "./data";
import "./shell";
import "./home";
import "./forms";
import "./profile";
import "./reminders";
import "./visit";
import "./actions";
import "./questions";
import "./voice";
import "./answers";
import "./conversation";
import "./tasks";
import "./counselling";
import "./learning";
import "./stock";
import "./boot";

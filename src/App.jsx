import ProjectsSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import SelectedProject from "./components/SelectedProject";
import Project from "./models/Project.js";
import { useState } from "react";
import Task from "./models/Task";
import EventModal from "./models/EventModal.js";
import CalendarView from "./components/CalendarView.jsx";
import demoProjects from "./data/demoProjects.json";

function App() {
  // const [projectsState, setProjectsState] = useState({
  //   selectedProjectID: undefined,
  //   projects: []
  // });

  const [projectsState, setProjectsState] = useState(() => {

  const hydratedProjects =
    demoProjects.map(project => {

      const hydratedTasks =
        project.tasks.map(task => {

          const hydratedTask =
            new Task({
              ...task,

              dateCreated:
                new Date(task.dateCreated),

              dateDue:
                new Date(task.dateDue),

              dateCompleted:
                task.dateCompleted
                  ? new Date(task.dateCompleted)
                  : null
            });

          if (task.taskEvent) {

            hydratedTask.taskEvent =
              new EventModal({
                id: task.taskEvent.id,
                title: task.taskEvent.title,

                start:
                  new Date(
                    task.taskEvent.start
                  ),

                end:
                  new Date(
                    task.taskEvent.end
                  )
              });
          }

          return hydratedTask;
        });

      return new Project(
        project.id,
        project.title,
        project.description,
        new Date(project.dueDate),
        hydratedTasks
      );
    });

  return {
    selectedProjectID:
      hydratedProjects[0]?.id,

    projects:
      hydratedProjects
  };
});



  function handleStartAddProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectID: null
      };
    });
  }

  /**
   * 
   * @param {Project} projectData 
   */
  function handleAddProject(projectData) {
    setProjectsState(prevState => {
      projectData.id = Math.floor(Math.random() * 100);

      const nextProjectsState = {
        ...prevState,
        projects: [...prevState.projects, projectData]
      };
    
      nextProjectsState.selectedProjectID = undefined;

      return nextProjectsState;
    });

  }

  function handleCancelProject() {
    setProjectsState(prevState => {
      return {
        selectedProjectID: undefined,
        projects: [...prevState.projects]
      };
    });
  }

  function handleSelectProject(id) {
    setProjectsState(prevState => {
      return {
        ...prevState,
        selectedProjectID: id,
      };
    });
  }

  function handleDeleteProject() {
    setProjectsState(prevState => {
      return {
        ...prevState,
        projects: prevState.projects.filter(
          project => project.id !== prevState.selectedProjectID),
        selectedProjectID: undefined,
      };
    });
  }

  /**
   * @param {Task} task
   */
  function handleAddTaskToProject(task) {

  setProjectsState(prevState => {

    const updatedProjects =
      prevState.projects.map(project => {

        if (
          project.id !==
          prevState.selectedProjectID
        ) {
          return project;
        }

        const updatedProject =
          new Project(
            project.id,
            project.title,
            project.description,
            project.dueDate,
            [...project.tasks]
          );


        task.createEvent();
        updatedProject.addTask(task);

        return updatedProject;
      });

    return {
      ...prevState,
      projects: updatedProjects
    };
  });
}

  /**
   * @param {Task} task
   */
  function handleTaskStatusChange(task) {

    setProjectsState(prevState => {

        const updatedProjects =
            prevState.projects.map(project => {

                if (
                    project.id !==
                    prevState.selectedProjectID
                ) {
                    return project;
                }

                const updatedTasks =
                    project.tasks.map(t => {

                        if (t.id !== task.id) {
                            return t;
                        }

                        const updatedTask =
                            new Task({...t});

                        if(updatedTask.isCompleted){
                            updatedTask.markIncomplete();
                        }
                        else{
                            updatedTask.markComplete();
                        }

                        return updatedTask;
                    });

                return new Project(
                    project.id,
                    project.title,
                    project.description,
                    project.dueDate,
                    updatedTasks
                );
            });

        return {
            ...prevState,
            projects: updatedProjects
        };
    });
}

  function handleDeleteTaskFromProject(task) {

  setProjectsState(prevState => {

    const updatedProjects =
      prevState.projects.map(project => {

        if (
          project.id !==
          prevState.selectedProjectID
        ) {
          return project;
        }

        const updatedProject =
          new Project(
            project.id,
            project.title,
            project.description,
            project.dueDate,
            [...project.tasks]
          );

        updatedProject.removeTask(
          task.id
        );

        return updatedProject;
      });

    return {
      ...prevState,
      projects: updatedProjects
    };
  });
}

  function handleTaskEdit(task) {

    setProjectsState(prevState => {

        const otherProjects =
            prevState.projects.filter(
                project =>
                    project.id !==
                    prevState.selectedProjectID
            );

        const selectedProject =
            prevState.projects.find(
                project =>
                    project.id ===
                    prevState.selectedProjectID
            );

        const otherTasks =
            selectedProject.tasks.filter(
                t => t.id !== task.id
            );

        const originalTask =
            selectedProject.tasks.find(
                t => t.id === task.id
            );

        const updatedTask = new Task({

            ...originalTask,

            title: task.title,

            description:
                task.description,

            dateDue: task.dateDue
        });

        updatedTask.createEvent();

        const currentProject =
            new Project(
                selectedProject.id,
                selectedProject.title,
                selectedProject.description,
                selectedProject.dueDate,
                [
                    ...otherTasks,
                    updatedTask
                ]
            );

        return {

            ...prevState,

            projects: [
                ...otherProjects,
                currentProject
              ]
          };
      });
  }

  function getSelectedProjectEvents() {

    const selectedProject =
        projectsState.projects.find(
            project =>
                project.id ===
                projectsState.selectedProjectID
        );

    const events =
        selectedProject?.tasks
            ?.filter(task => task?.taskEvent)
            .map(task => task.taskEvent.toJSON()) || [];

    return events;
}

  /**
   * 
   * @returns {Project} - The active project instance in memory
   */
  function getSelectedProject() {
    return projectsState.projects.find(
      project => project.id === projectsState.selectedProjectID
    );
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar
        onStartAddProject={handleStartAddProject}
        projects={projectsState.projects}
        onSelectProject={handleSelectProject}
      />
      {projectsState.selectedProjectID != null && (
        <>
        
          <SelectedProject
              project={getSelectedProject()}
              onDeleteProject={handleDeleteProject}
              onAddTask={handleAddTaskToProject}
              onTaskStatusChange={handleTaskStatusChange}
              onTaskEdit={handleTaskEdit}
              onDeleteTask={handleDeleteTaskFromProject}
          />

          <CalendarView 
            events={getSelectedProjectEvents()}
          />
    </>
  )}


      {projectsState.selectedProjectID === null && (
        <NewProject 
          onAddProject={handleAddProject} 
          onCancelProject={handleCancelProject} 
        />
      )}
      {projectsState.selectedProjectID === undefined && (
        <NoProjectSelected 
          onStartAddProject={handleStartAddProject} 
        />
      )}
    </main>
  );
}

export default App;

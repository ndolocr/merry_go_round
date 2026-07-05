$(function () {

    let currentStep = 1;
    const totalSteps = 5;

    function getStepName(step) {

        switch (step) {
            case 1: return "personal";
            case 2: return "employment";
            case 3: return "roles";
            case 4: return "security";
            case 5: return "review";
        }

    }

    function showStep(step) {

        // Hide all panels
        $(".wizard-panel").hide();

        // Show current panel
        $("#step-" + getStepName(step)).fadeIn(200);

        // Update wizard steps
        $(".wizard-step").removeClass("active completed");

        $(".wizard-step").each(function (index) {

            if (index + 1 < step) {

                $(this).addClass("completed");

            }

            if (index + 1 === step) {

                $(this).addClass("active");

            }

        });

        // ============================
        // Navigation Buttons
        // ============================

        // Previous Button
        if (step === 1) {

            $("#btnPrevious").hide();

        } else {

            $("#btnPrevious").show();

        }

        // Next / Create Button
        if (step === totalSteps) {

            $("#btnNext").hide();
            $("#btnCreate").show();

        } else {

            $("#btnNext").show();
            $("#btnCreate").hide();

        }

    }

    // Next
    $("#btnNext, .btn-next").on("click", function () {

        if (currentStep < totalSteps) {

            currentStep++;
            showStep(currentStep);

        }

    });

    // Previous
    $("#btnPrevious, .btn-previous").on("click", function () {

        if (currentStep > 1) {

            currentStep--;
            showStep(currentStep);

        }

    });

    // Create User
    $("#btnCreate").on("click", function () {

        alert("Create User clicked.");

        // Later this will submit the form
        // $("#createUserForm").submit();

    });

    // Initialize Wizard
    showStep(currentStep);

});
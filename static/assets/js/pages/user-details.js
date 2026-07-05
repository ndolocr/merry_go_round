// $(document).ready(function () {

//     $(".case-tab").on("click", function () {

//         // Remove active class from all tabs
//         $(".case-tab").removeClass("active");

//         // Activate clicked tab
//         $(this).addClass("active");

//         // Hide all panels
//         $("#profile-panel").hide();
//         $("#roles-panel").hide();
//         $("#permissions-panel").hide();
//         $("#security-panel").hide();
//         $("#cases-panel").hide();
//         $("#activity-panel").hide();

//         // Show selected panel
//         $("#" + $(this).data("tab")).fadeIn(200);

//     });

// });

// $(document).ready(function () {

//     $(".case-tab").on("click", function () {

//         let target = $(this).data("tab");

//         $(".case-tab").removeClass("active");

//         $(this).addClass("active");

//         $(".case-tab-content > div").hide();

//         $("#" + target).fadeIn(200);

//     });

// });


class WorkspaceTabs {

    constructor(container) {

        this.container = $(container);

        this.init();

    }

    init() {

        const self = this;

        this.container.find(".case-tab").on("click", function () {

            self.container.find(".case-tab")
                .removeClass("active");

            $(this).addClass("active");

            self.container.find(".case-tab-content > div")
                .hide();

            $("#" + $(this).data("tab"))
                .fadeIn(200);

        });

    }

}

$(function(){

    new WorkspaceTabs(".fs-container");

});
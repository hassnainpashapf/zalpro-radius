"use strict";

// Class definition
var KTEditProfile = function () {
    // Elements
    var modal;
    var modalEl;

    var steppers;
    var form;
    var formSubmitButton;
    var formContinueButton;

    // Variables
    var stepperObj;
    var validations = [];

    // Private Functions
    var initStepper = function () {
        // Initialize Stepper
        stepperObj = new KTStepper(steppers);

        // Stepper change event
        stepperObj.on('kt.stepper.changed', function (steppers) {
            if (stepperObj.getCurrentStepIndex() === 2) {
                formSubmitButton.classList.remove('d-none');
                formSubmitButton.classList.add('d-inline-block');
                formContinueButton.classList.add('d-none');
            } else if (stepperObj.getCurrentStepIndex() === 3) {
                formSubmitButton.classList.add('d-none');
                formContinueButton.classList.add('d-none');
            } else {
                formSubmitButton.classList.remove('d-inline-block');
                formSubmitButton.classList.remove('d-none');
                formContinueButton.classList.remove('d-none');
            }
        });

        // Validation before going to next page
        stepperObj.on('kt.stepper.next', function (steppers) {
            console.log('stepper.next');

            // Validate form before change stepper step
            var validator = validations[steppers.getCurrentStepIndex() - 1]; // get validator for currnt step

            if (validator) {
                validator.validate().then(function (status) {
                    console.log('validated!');

                    if (status == 'Valid') {
                        steppers.goNext();

                        //KTUtil.scrollTop();
                    } else {
                        // Show error message popup. For more info check the plugin's official documentation: https://sweetalert2.github.io/
                        Swal.fire({
                            text: "Sorry, looks like there are some errors detected, please try again.",
                            icon: "error",
                            buttonsStyling: false,
                            confirmButtonText: "Ok, got it!",
                            customClass: {
                                confirmButton: "btn btn-light"
                            }
                        }).then(function () {
                            //KTUtil.scrollTop();
                        });
                    }
                });
            } else {
                steppers.goNext();

                KTUtil.scrollTop();
            }
        });

        // Prev event
        stepperObj.on('kt.stepper.previous', function (steppers) {
            console.log('stepper.previous');

            steppers.goPrevious();
            KTUtil.scrollTop();
        });

        formSubmitButton.addEventListener('click', function (e) {
            // Validate form before change stepper step
            var validator = validations[0]; // get validator for last form

            validator.validate().then(function (status) {
                console.log('validated!');

                if (status == 'Valid') {
                    // Prevent default button action
                    e.preventDefault();

                    // Disable button to avoid multiple click 
                    formSubmitButton.disabled = true;

                    // Show loading indication
                    formSubmitButton.setAttribute('data-kt-indicator', 'on');

                    // Simulate form submission
                    setTimeout(function () {
                        // Hide loading indication
                        formSubmitButton.removeAttribute('data-kt-indicator');

                        // Enable button
                        formSubmitButton.disabled = false;
                        // Show popup confirmation 
                        Swal.fire({
                            text: "Form has been successfully submitted!",
                            icon: "success",
                            buttonsStyling: false,
                            confirmButtonText: "Ok, got it!",
                            customClass: {
                                confirmButton: "btn btn-primary"
                            }
                        }).then(function (result) {
                            if (result.isConfirmed) {
                                modal.hide();
                            }
                        });

                        stepperObj.goNext();
                        //KTUtil.scrollTop();
                    }, 2000);
                } else {
                    Swal.fire({
                        text: "Sorry, looks like there are some errors detected, please try again.",
                        icon: "error",
                        buttonsStyling: false,
                        confirmButtonText: "Ok, got it!",
                        customClass: {
                            confirmButton: "btn btn-light"
                        }
                    }).then(function () {
                        KTUtil.scrollTop();
                    });
                }
            });
        });
    }

    var initValidation = function () {
        // Init form validation rules. For more info check the FormValidation plugin's official documentation:https://formvalidation.io/
        // Step 1
        validations.push(FormValidation.formValidation(
            form,
            {
                fields: {
                    customers_edit_name: {
                        validators: {
                            notEmpty: {
                                message: 'Name is required'
                            }
                        }
                    },
                    customers_edit_username: {
                        validators: {
                            notEmpty: {
                                message: 'Userame is required'
                            }
                        }
                    },
                    customer_edit_nas: {
                        validators: {
                            notEmpty: {
                                message: 'NAS is required'
                            }
                        }
                    },
                    customer_edit_national_id: {
                        validators: {
                            notEmpty: {
                                message: 'National ID is required'
                            }
                        }
                    },
                    customer_edit_mobile: {
                        validators: {
                            notEmpty: {
                                message: 'Mobile is required'
                            }
                        }
                    },
                    customers_edit_connection_type: {
                        validators: {
                            notEmpty: {
                                message: 'Connection Type is required'
                            }
                        }
                    }
                },
                plugins: {
                    trigger: new FormValidation.plugins.Trigger(),
                    bootstrap: new FormValidation.plugins.Bootstrap5({
                        rowSelector: '.fv-row',
                        eleInvalidClass: '',
                        eleValidClass: ''
                    })
                }
            }
        ));

    }

    return {
        // Public Functions
        init: function () {
            // Elements
            modalEl = document.getElementById('kt_modal_customers_edit_profile');

            if (!modalEl) {
                return;
            }

            modal = new bootstrap.Modal(modalEl);

            steppers = document.getElementById("kt_modal_customers_edit_profile_stepper");
            form = document.getElementById('kt_modal_customers_edit_profile_form');
            formSubmitButton = steppers.querySelector('[data-kt-stepper-action="submit"]');
            formContinueButton = steppers.querySelector('[data-kt-stepper-action="next"]');

            initStepper();
            initValidation();
        }
    };
}();

// On document ready
KTUtil.onDOMContentLoaded(function () {
    KTEditProfile.init();
});
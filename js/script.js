jQuery("#js-drawar-title").on("click", function () {
	jQuery("#js-drawar-list").slideToggle();
});

jQuery(window).on("scroll", function () {
	let scrollVal = jQuery(window).scrollTop();

	if (scrollVal >= 80) {
		jQuery("#to-top-btn").fadeIn();
	} else {
		jQuery("#to-top-btn").fadeOut();
	}
});

jQuery("#to-top-btn").on("click", function () {
	jQuery("html, body").animate(
		{
			scrollTop: 0,
		},
		500,
	);
	return false;
});

jQuery(".menu-img").on("click", function () {
	jQuery("#modal-wrap").toggleClass("is-modal");

	let modalImg = jQuery(this).attr("src");
	jQuery(".modal-img").attr("src", modalImg);
});

jQuery("#modal-overlay, #close-modal, #modal-content").on("click", function () {
	jQuery("#modal-wrap").removeClass("is-modal");
});

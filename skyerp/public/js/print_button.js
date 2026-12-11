// Print button for SkyERP doctypes
frappe.ui.form.on('Quotation', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Sales Order', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Delivery Note', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Sales Invoice', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Purchase Order', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Purchase Receipt', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

frappe.ui.form.on('Purchase Invoice', {
	refresh: function(frm) {
		add_print_button(frm);
	}
});

function add_print_button(frm) {
	// Check if button already exists
	if ($('[data-label="Print"]').length > 0) {
		return;
	}

	// Add Print button in toolbar
	frm.add_custom_button('Print', function() {
		frm.print();
	}, 'Actions');
}

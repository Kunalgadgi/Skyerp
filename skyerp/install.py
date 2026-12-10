import frappe

DEFAULT_PRINT_FORMATS = {
	"Quotation": "Quotation",
	"Sales Order": "Proforma Invoice SO",
	"Delivery Note": "Delivery Note",
	"Sales Invoice": "S.I.",
	"Purchase Order": "P.O",
}


def after_install():
	"""Set default print formats for core sales/buying DocTypes."""
	for doctype, print_format in DEFAULT_PRINT_FORMATS.items():
		if not frappe.db.exists("Print Format", print_format):
			continue

		frappe.make_property_setter(
			{
				"doctype": doctype,
				"doctype_or_field": "DocType",
				"property": "default_print_format",
				"value": print_format,
				"property_type": "Data",
			},
			is_system_generated=False,
		)

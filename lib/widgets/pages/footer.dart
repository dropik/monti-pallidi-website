import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/contacts_section.dart';
import 'package:monti_pallidi_website/widgets/pages/refs_section.dart';

class Footer extends StatelessWidget {
  const Footer({super.key});

  @override
  Widget build(BuildContext context) {
    return const Column(
      children: [
        ContactsSection(),
        RefsSection(),
      ],
    );
  }
}

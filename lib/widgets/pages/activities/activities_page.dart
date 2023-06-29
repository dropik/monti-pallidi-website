import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/activities/header_section.dart';
import 'package:monti_pallidi_website/widgets/pages/footer.dart';

class ActivitiesPage extends StatelessWidget {
  const ActivitiesPage({super.key});

  @override
  Widget build(BuildContext context) {
    return CustomScrollView(
      slivers: [
        SliverList.list(
          children: const [
            Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                HeaderSection(),
                Footer(),
              ],
            ),
          ],
        ),
      ],
    );
  }
}

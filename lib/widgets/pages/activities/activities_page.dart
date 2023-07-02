import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/footer.dart';
import 'package:monti_pallidi_website/widgets/pages/pages.dart';
import 'package:monti_pallidi_website/widgets/smooth_scroll.dart';

import 'activities_section.dart';
import 'header_section.dart';

class ActivitiesPage extends StatelessWidget {
  final Function(AppBarState appBarState) onAppBarStateChanged;

  const ActivitiesPage({
    super.key,
    required this.onAppBarStateChanged,
  });

  @override
  Widget build(BuildContext context) {
    return SmoothScroll(
      onAppBarStateChanged: onAppBarStateChanged,
      builder: (context, controller, physics) => ListView(
        controller: controller,
        physics: physics,
        children: const [
          Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              HeaderSection(),
              ActivitiesSection(),
              Footer(),
            ],
          ),
        ],
      ),
    );
  }
}

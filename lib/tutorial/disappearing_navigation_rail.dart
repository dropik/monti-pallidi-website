import 'package:flutter/material.dart';

import 'package:monti_pallidi_website/tutorial/animations.dart';
import 'package:monti_pallidi_website/tutorial/destinations.dart';
import 'package:monti_pallidi_website/tutorial/transitions/nav_rail_transition.dart';
import 'package:monti_pallidi_website/tutorial/animated_floating_action_button.dart';

class DisappearingNavigationRail extends StatelessWidget {
  final RailAnimation railAnimation;
  final RailFabAnimation railFabAnimation;
  final Color backgroundColor;
  final int selectedIndex;
  final ValueChanged<int>? onDestinationSelected;

  const DisappearingNavigationRail({
    super.key,
    required this.railAnimation,
    required this.railFabAnimation,
    required this.backgroundColor,
    required this.selectedIndex,
    this.onDestinationSelected,
  });

  @override
  Widget build(BuildContext context) {
    return NavRailTransition(
        animation: railAnimation,
        backgroundColor: backgroundColor,
        child: NavigationRail(
          selectedIndex: selectedIndex,
          backgroundColor: backgroundColor,
          onDestinationSelected: onDestinationSelected,
          leading: Column(
            children: [
              IconButton(onPressed: () {}, icon: const Icon(Icons.menu)),
              const SizedBox(height: 8),
              AnimatedFloatingActionButton(
                animation: railFabAnimation,
                elevation: 0,
                onPressed: () {},
                child: const Icon(Icons.add),
              ),
            ],
          ),
          groupAlignment: -0.85,
          destinations: destinations.map((d) {
            return NavigationRailDestination(
                icon: Icon(d.icon), label: Text(d.label));
          }).toList(),
        ));
  }
}
